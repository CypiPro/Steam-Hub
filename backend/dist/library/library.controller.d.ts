import { LibraryService } from './library.service';
import { GetLibraryDto } from './dto/get-library.dto';
import { GetLibraryResultsDto } from './dto/get-library-results.dto';
export declare class LibraryController {
    private readonly libraryService;
    constructor(libraryService: LibraryService);
    getLibrary(query: GetLibraryDto): Promise<GetLibraryResultsDto>;
}
