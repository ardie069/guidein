import { Test, TestingModule } from '@nestjs/testing';
import { ServiceAddonsService } from './service-addons.service';

describe('ServiceAddonsService', () => {
  let service: ServiceAddonsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ServiceAddonsService],
    }).compile();

    service = module.get<ServiceAddonsService>(ServiceAddonsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
