import { Injectable, Logger } from '@nestjs/common';
import * as ExcelJS            from 'exceljs';
import * as path               from 'path';
import PdfPrinter              from 'pdfmake';

export interface ExportColumn {
  key:    string;
  header: string;
  width?: number;
}

export interface ExportOptions<T = Record<string, unknown>> {
  columns: ExportColumn[];
  data:    T[];
  title?:  string;
}

@Injectable()
export class ExportService {
  private readonly logger = new Logger(ExportService.name);

  // ── CSV ──────────────────────────────────────────────────────────────────────

  generateCsv<T extends Record<string, unknown>>(options: ExportOptions<T>): Buffer {
    const { columns, data } = options;

    const headerRow = columns.map((c) => `"${c.header}"`).join(',');
    const dataRows  = data.map((row) =>
      columns.map((c) => {
        const val = row[c.key];
        const str = val == null ? '' : String(val);
        return `"${str.replace(/"/g, '""')}"`;
      }).join(','),
    );

    const csv = [headerRow, ...dataRows].join('\r\n');
    return Buffer.from(csv, 'utf-8');
  }

  // ── Excel ─────────────────────────────────────────────────────────────────────

  async generateExcel<T extends Record<string, unknown>>(
    options: ExportOptions<T>,
  ): Promise<Buffer> {
    const workbook  = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(options.title ?? 'Export');

    // Header row styling
    worksheet.columns = options.columns.map((c) => ({
      header: c.header,
      key:    c.key,
      width:  c.width ?? 20,
    }));

    const headerRow = worksheet.getRow(1);
    headerRow.font      = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.fill      = {
      type:    'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1E3A5F' },
    };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };
    headerRow.height    = 24;

    // Data rows with alternating fill
    options.data.forEach((row, idx) => {
      const wsRow  = worksheet.addRow(row);
      wsRow.height = 18;
      if (idx % 2 === 1) {
        wsRow.fill = {
          type:    'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFEFF4FF' },
        };
      }
    });

    // Borders on all cells
    worksheet.eachRow((row) => {
      row.eachCell((cell) => {
        cell.border = {
          top:    { style: 'thin', color: { argb: 'FFCCCCCC' } },
          left:   { style: 'thin', color: { argb: 'FFCCCCCC' } },
          bottom: { style: 'thin', color: { argb: 'FFCCCCCC' } },
          right:  { style: 'thin', color: { argb: 'FFCCCCCC' } },
        };
      });
    });

    this.logger.log('Starting Excel workbook generation...');
    const arrayBuffer = await workbook.xlsx.writeBuffer();
    this.logger.log('Excel workbook generated successfully');
    return Buffer.from(arrayBuffer as unknown as Buffer);
  }

  // ── PDF ───────────────────────────────────────────────────────────────────────

  generatePdf<T extends Record<string, unknown>>(
    options: ExportOptions<T>,
  ): Promise<Buffer> {
    const fontsPath = path.resolve(process.cwd(), 'node_modules', 'pdfmake', 'fonts', 'Roboto');
    const fonts = {
      Roboto: {
        normal:      path.join(fontsPath, 'Roboto-Regular.ttf'),
        bold:        path.join(fontsPath, 'Roboto-Medium.ttf'),
        italics:     path.join(fontsPath, 'Roboto-Italic.ttf'),
        bolditalics: path.join(fontsPath, 'Roboto-MediumItalic.ttf'),
      },
    };

    // pdfmake 0.3.x exports an instance as default
    const pdfMake = (PdfPrinter as any).default || PdfPrinter;
    pdfMake.setFonts(fonts);

    const headerCells = options.columns.map((c) => ({
      text:       c.header,
      bold:       true,
      color:      'white',
      fillColor:  '#1E3A5F',
      fontSize:   10,
    }));

    const bodyRows = options.data.map((row, idx) =>
      options.columns.map((c) => ({
        text:      row[c.key] == null ? '' : String(row[c.key]),
        fontSize:  9,
        fillColor: idx % 2 === 1 ? '#EFF4FF' : '#FFFFFF',
      })),
    );

    const docDefinition = {
      pageOrientation: 'landscape' as const,
      content: [
        {
          text:     options.title ?? 'Export',
          style:    'header',
          margin:   [0, 0, 0, 12],
        },
        {
          table: {
            headerRows: 1,
            widths:     options.columns.map(() => '*'),
            body:       [headerCells, ...bodyRows],
          },
          layout: 'lightHorizontalLines',
        },
      ],
      styles: {
        header: { fontSize: 16, bold: true, color: '#1E3A5F' },
      },
      defaultStyle: {
        font: 'Roboto',
      },
    };

    this.logger.log('Starting PDF generation with pdfmake instance...');
    try {
      const pdfDoc = pdfMake.createPdf(docDefinition as any);
      return pdfDoc.getBuffer();
    } catch (err) {
      this.logger.error('PDF generation caught error:', err);
      throw err;
    }
  }
}
