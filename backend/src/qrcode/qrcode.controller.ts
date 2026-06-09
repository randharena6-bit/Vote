import { Controller, Get, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { QRCodeService } from './qrcode.service';

@Controller('qrcode')
export class QRCodeController {
  constructor(private readonly qrCodeService: QRCodeService) {}

  @Get(':candidateId/:eventId')
  async getQRCode(
    @Param('candidateId') candidateId: string,
    @Param('eventId') eventId: string,
    @Res() res: Response,
  ) {
    const data = JSON.stringify({ candidateId, eventId });
    const buffer = await this.qrCodeService.generateQRCodeBuffer(data);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="qr-${candidateId}.png"`);
    res.send(buffer);
  }
}
