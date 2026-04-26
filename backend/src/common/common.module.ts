import { Module } from '@nestjs/common';
import { HashService } from './helpers/hash';

@Module({
  providers: [HashService],
  exports: [HashService],
})
export class CommonModule {}
