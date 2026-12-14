import { Test, TestingModule } from '@nestjs/testing';
import { SteamAccountsController } from './steam-accounts.controller';

describe('SteamAccountsController', () => {
  let controller: SteamAccountsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SteamAccountsController],
    }).compile();

    controller = module.get<SteamAccountsController>(SteamAccountsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
