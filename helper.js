require('dotenv').config()
const sdk = require("node-appwrite");
const { Query } = require('node-appwrite')

const client = new sdk.Client();
const tiresDb = new sdk.TablesDB(client);
const projectId = process.env.PROJECT_ID;
const databaseId = process.env.DATABASE_ID;
const tableId = process.env.TABLE_ID;

client
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject(projectId)
    .setKey(process.env.API_KEY);

const pageSize = 25;

async function fetchRows(page=1, search="") {
    const queries = [
        Query.offset((page - 1) * pageSize),
        Query.limit(pageSize),
    ]

    if (search) {
        queries.push(Query.or(
            [
                Query.contains("size", search),
                Query.contains("name", search)
            ]
        ))
    }

    const rows = await tiresDb.listRows({
        databaseId,
        tableId,
        queries
    })

    return {
        ...rows,
        currentPage: parseInt(page),
        totalPages: Math.ceil(rows.total / pageSize),
    }
}

async function editPrice(rowId, value) {
    const result = await tiresDb.updateRow({
        databaseId,
        tableId,
        rowId,
        data: {
            "price": parseInt(value)
        }
    })
    return result;
}

module.exports = {
    fetchRows,
    editPrice,
}