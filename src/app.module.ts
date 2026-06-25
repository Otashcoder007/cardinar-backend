import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AuthModule } from '@/features/authentication/auth/auth.module';
import { typeOrmConfig } from '@/config/type-orm.config';
import { ProductsModule } from '@/features/store/products/products.module';
import { ConfigModule } from '@nestjs/config';
import { CategoriesModule } from './features/store/categories/categories.module';
import { CarMakesModule } from './features/store/car-makes/car-makes.module';
import { CarModelsModule } from '@/features/store/car-models/car-models.module';
import { ArticulModule } from './features/store/articul/articul.module';
import { ColorsModule } from './features/store/colors/colors.module';
import { ProductColorsModule } from './features/store/product-colors/product-colors.module';
import { MaterialsModule } from './features/store/materials/materials.module';
import { PartsModule } from './features/store/parts/parts.module';
import { CustomModelsModule } from './features/store/custom-models/custom-models.module';
import { CustomProductsModule } from './features/store/custom-products/custom-products.module';
import { BranchesModule } from './features/store/branches/branches.module';
import { OrdersModule } from './features/store/orders/orders.module';
import { BannersModule } from './features/store/banners/banners.module';
import { RequestsModule } from './features/store/requests/requests.module';
import { SocialLinksModule } from './features/store/social-links/social-links.module';
import { StaticInfoModule } from './features/store/static-info/static-info.module';
import { PhoneNumbersModule } from './features/store/phone-numbers/phone-numbers.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(typeOrmConfig),
    CqrsModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    AuthModule,
    ProductsModule,
    CategoriesModule,
    CarMakesModule,
    CarModelsModule,
    ArticulModule,
    ColorsModule,
    ProductColorsModule,
    MaterialsModule,
    PartsModule,
    CustomModelsModule,
    CustomProductsModule,
    BranchesModule,
    OrdersModule,
    BannersModule,
    RequestsModule,
    SocialLinksModule,
    StaticInfoModule,
    PhoneNumbersModule,
  ],
})
export class AppModule {}
