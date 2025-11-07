"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DbRepository = void 0;
class DbRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return await this.model.create(data);
    }
    async findOne({ filter, populate, }) {
        return await this.model.findOne(filter || {}).populate(populate || []);
    }
    async updateOne({ filter, data, }) {
        return await this.model.updateOne(filter, data);
    }
}
exports.DbRepository = DbRepository;
//# sourceMappingURL=db.repository.js.map