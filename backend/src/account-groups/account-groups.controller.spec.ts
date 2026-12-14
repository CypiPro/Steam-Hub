import { Test, TestingModule } from '@nestjs/testing';
import { AccountGroupsController } from './account-groups.controller';

describe('AccountGroupsController', () => {
  let controller: AccountGroupsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AccountGroupsController],
    }).compile();

    controller = module.get<AccountGroupsController>(AccountGroupsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
