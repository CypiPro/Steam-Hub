import { Test, TestingModule } from '@nestjs/testing';
import { SteamAccountsService } from './steam-accounts.service';

describe('SteamAccountsService', () => {
  let service: SteamAccountsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SteamAccountsService],
    }).compile();

    service = module.get<SteamAccountsService>(SteamAccountsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
