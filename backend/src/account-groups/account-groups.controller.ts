import { Controller } from '@nestjs/common';
import { AccountGroupsService } from './account-groups.service';

@Controller('account-groups')
export class AccountGroupsController {
    constructor(private readonly accountGroupsService: AccountGroupsService) {}

}
