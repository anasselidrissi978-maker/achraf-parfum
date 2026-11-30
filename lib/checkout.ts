export const emailPattern = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;
export const phonePattern = /^(0|\+212)[5-7]\d{8}$/;
export const normalizePhone = (phone: string) => phone.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) % 16)).replace(/[\s.-]/g, "");

export const checkoutErrors = {
  invalid: { fr: "Vérifiez les coordonnées, l’adresse et les conditions de vente.", ar: "تحقق من بيانات الاتصال والعنوان والموافقة على شروط البيع." },
  cart: { fr: "Vérifiez les articles et les quantités dans votre panier.", ar: "تحقق من المنتجات والكميات في سلتك." },
  unavailable: { fr: "Un article de votre panier n’est plus disponible.", ar: "أحد منتجات سلتك لم يعد متاحاً." },
  total: { fr: "Le montant a changé. Actualisez la page pour consulter le nouveau total.", ar: "تغير مبلغ الطلب. حدّث الصفحة للاطلاع على المجموع الجديد." },
  changed: { fr: "Cette tentative correspond déjà à une commande différente. Contactez la boutique pour la vérifier.", ar: "ترتبط هذه المحاولة بطلب مختلف. تواصل مع المتجر للتحقق منه." },
  failed: { fr: "Impossible d’enregistrer votre commande. Réessayez ou contactez la boutique.", ar: "تعذر تسجيل طلبك. أعد المحاولة أو تواصل مع المتجر." },
} as const;

export type CheckoutError = keyof typeof checkoutErrors;
