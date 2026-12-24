
import { supabase } from "@/integrations/supabase/client";

const PLAY_BILLING = "https://play.google.com/billing";

type PlayProduct = {
  itemId: string;
  title: string;
  description: string;
  price: {
    currency: string;
    value: string;
  };
};

type PlayPurchase = {
  itemId: string;
  purchaseToken: string;
};

type PlayService = {
  getDetails(ids: string[]): Promise<PlayProduct[]>;
  listPurchases(): Promise<PlayPurchase[]>;
};

declare global {
  interface Window {
    getDigitalGoodsService?: (
      method: string
    ) => Promise<PlayService>;
  }
}

export async function getPlayBilling() {
  if (!window.getDigitalGoodsService) {
    throw new Error(
      "Google Play checkout is available inside the installed Android app."
    );
  }

  return window.getDigitalGoodsService(PLAY_BILLING);
}

export async function getPlayPrices() {
  const service = await getPlayBilling();

  return service.getDetails([
    "mindreliever_quarterly",
    "mindreliever_annual",
  ]);
}

export async function buyPlaySubscription(productId: string) {
  const service = await getPlayBilling();

  const products = await service.getDetails([productId]);

  if (!products.length) {
    throw new Error("This subscription is currently unavailable.");
  }

  const request = new PaymentRequest(
    [{
      supportedMethods: PLAY_BILLING,
      data: { sku: productId },
    }],
    {
      total: {
        label: "Mind Reliever membership",
        amount: { currency: "GBP", value: "0" },
      },
    }
  );

  const response = await request.show();

  try {
    const details = response.details as {
      purchaseToken?: string;
    };

    if (!details.purchaseToken) {
      throw new Error("Google Play did not return a purchase token.");
    }

    const { data, error } = await supabase.functions.invoke(
      "verify-google-play-subscription",
      {
        body: {
          productId,
          purchaseToken: details.purchaseToken,
        },
      }
    );

    if (error || !data?.verified) {
      throw new Error(
        data?.error || error?.message || "Purchase verification failed."
      );
    }

    await response.complete("success");

    return data;
  } catch (error) {
    await response.complete("fail");
    throw error;
  }
}

export async function restorePlayPurchases() {
  const service = await getPlayBilling();
  const purchases = await service.listPurchases();

  const results = await Promise.all(
    purchases
      .filter((purchase) =>
        [
          "mindreliever_quarterly",
          "mindreliever_annual",
        ].includes(purchase.itemId)
      )
      .map((purchase) =>
        supabase.functions.invoke(
          "verify-google-play-subscription",
          {
            body: {
              productId: purchase.itemId,
              purchaseToken: purchase.purchaseToken,
            },
          }
        )
      )
  );

  const failed = results.some(
    (result) => result.error || !result.data?.verified
  );

  if (failed) {
    throw new Error("Some purchases could not be restored. Please contact support.");
  }

  return results.length;
}
