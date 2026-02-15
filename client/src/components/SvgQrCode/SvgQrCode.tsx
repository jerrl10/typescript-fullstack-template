import { SVGAttributes } from "preact";
import { QRCodeSVG } from "qrcode.react";

interface SvgQrCodeProps extends SVGAttributes {
  value: string;
}

export const SvgQrCode = ({ value, width, height }: SvgQrCodeProps) => {
  return !!value && (
    <QRCodeSVG value={value} width={width ?? 160} height={height ?? width ?? 160}/>
  );
}
