import { Test, TestingModule } from '@nestjs/testing';
import { ServiceAddonsController } from './service-addons.controller';
import { ServiceAddonsService } from './service-addons.service';

describe('ServiceAddonsController', () => {
  let controller: ServiceAddonsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServiceAddonsController],
      providers: [ServiceAddonsService],
    }).compile();

    controller = module.get<ServiceAddonsController>(ServiceAddonsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
