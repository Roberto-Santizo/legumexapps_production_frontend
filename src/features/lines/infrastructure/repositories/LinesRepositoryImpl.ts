import type { CopyLineConfigurationInput, CopyLineConfigurationResponse, Line, LineForm, LinesDatasource, LinesRepository, PaginatedLines, LineFilters } from "@/features/lines/lines";

export class LinesRepositoryImpl implements LinesRepository {
    constructor(private datasource: LinesDatasource) { }

    createLine(payload: LineForm): Promise<string> {
        return this.datasource.createLine(payload);
    }

    getLines(limit: string, page: string, skuId?: string, filters?: LineFilters): Promise<PaginatedLines> {
        return this.datasource.getLines(limit, page, skuId, filters);
    }

    getLineByCode(code: string): Promise<Line> {
        return this.datasource.getLineByCode(code);
    }

    updateLineByCode(code: string, payload: LineForm): Promise<string> {
        return this.datasource.updateLineByCode(code, payload);
    }

    deleteLineByCode(code: string): Promise<string> {
        return this.datasource.deleteLineByCode(code);
    }

    uploadFile(file: File): Promise<string> {
        return this.datasource.uploadFile(file);
    }

    copyLineConfiguration(payload: CopyLineConfigurationInput): Promise<CopyLineConfigurationResponse> {
        return this.datasource.copyLineConfiguration(payload);
    }
}