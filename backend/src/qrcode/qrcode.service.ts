import { Injectable } from '@nestjs/common';
import * as QRCode from 'qrcode';

@Injectable()
export class QRCodeService {
  async generateQRCode(data: string): Promise<string> {
    try {
      const qrCodeDataUrl = await QRCode.toDataURL(data, {
        color: { dark: '#000', light: '#FFF' },
        width: 400,
        margin: 2,
      });
      return qrCodeDataUrl;
    } catch (error) {
      throw new Error('Failed to generate QR code');
    }
  }

  async generateQRCodeBuffer(data: string): Promise<Buffer> {
    try {
      return await QRCode.toBuffer(data, {
        color: { dark: '#000', light: '#FFF' },
        width: 400,
        margin: 2,
        type: 'png',
      });
    } catch (error) {
      throw new Error('Failed to generate QR code buffer');
    }
  }
}
