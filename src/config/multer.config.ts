import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import { v4 as uuid } from 'uuid';
import { extname } from 'path';

export const multerOptions = (folder: string) => ({
  storage: diskStorage({
    destination: `./uploads/${folder}`,

    filename: (req, file, cb) => {
      const filename = `${uuid()}${extname(file.originalname)}`;

      cb(null, filename);
    },
  }),

  fileFilter: (req, file, cb) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
      return cb(new BadRequestException('Only image files are allowed'), false);
    }

    cb(null, true);
  },

  limits: {
    fileSize: 15 * 1024 * 1024,
  },
});
