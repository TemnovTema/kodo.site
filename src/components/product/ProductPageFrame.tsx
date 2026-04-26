import type { ReactNode } from "react";

const widthClass = {
  narrow: "max-w-[980px] xl:max-w-[1080px] 2xl:max-w-[1160px]",
  default: "max-w-[1200px] xl:max-w-[1320px] 2xl:max-w-[1400px]",
  wide: "max-w-[1240px] xl:max-w-[1400px] 2xl:max-w-[1480px]",
} as const;

/**
 * Единая сетка контента продукта: выравнивание с сайдбаром, общие отступы.
 */
export function ProductPageFrame({
  children,
  width = "default",
}: {
  children: ReactNode;
  width?: keyof typeof widthClass;
}) {
  return (
    <div className="product-canvas min-h-full min-w-0">
      <div className={`product-page mx-auto w-full min-w-0 ${widthClass[width]}`}>{children}</div>
    </div>
  );
}
