import * as SQLite from 'expo-sqlite'
import * as Crypto from 'expo-crypto'

export interface Product {
    id: string,
    title: string,
    description?: string,
    price: number,
    created_at: number, 
    deleted_at?: number, 
}

class DatabaseManager {
    private db: SQLite.SQLiteDatabase | null = null
    private initPromise: Promise<void> | null = null

    async init(): Promise<void> {
        if (this.db) return
        if (this.initPromise) return this.initPromise

        this.initPromise = (async () => {
            const db = await SQLite.openDatabaseAsync('shop.db')

            await db.execAsync(`
                CREATE TABLE IF NOT EXISTS products (
                    id CHAR(32) PRIMARY KEY NOT NULL,
                    title TEXT NOT NULL,
                    description TEXT,
                    price REAL NOT NULL,
                    created_at INTEGER NOT NULL,
                    deleted_at INTEGER DEFAULT NULL
                )
                `)

            this.db = db
            console.log('Db created')
        })()

        return this.initPromise
    }

    async addProduct(title: string, price: number, description?: string): Promise<number> {
        if (!this.db) throw new Error('Db is not initialized')

        const result = await this.db.runAsync(
            'INSERT INTO products (id, title, price, description, created_at) VALUES(?, ?, ?, ?, ?)',
            [
                Crypto.randomUUID(),
                title,
                price,
                description ? description : null,
                Date.now()
            ]
        )

        return result.lastInsertRowId
    }

    async updateProduct(id: string, title: string, price: number, description?: string): Promise<void> {
        if (!this.db) throw new Error('Db is not initialized')

        await this.db.runAsync(
            `UPDATE products
            SET title = ?, price = ?, description = ?
            WHERE id = ?`,
            [
                title,
                price,
                description ? description : null,
                id
            ]
        )
    }

    async getAllProducts(showDeleted: boolean = false): Promise<Product[]> {
        if (!this.db) throw new Error('Db is not initialized')
        
        if (showDeleted) {
            return await this.db.getAllAsync<Product>(`
                SELECT * FROM products
                ORDER BY title
                `)
        }
        
        return await this.db.getAllAsync<Product>(`
            SELECT * FROM products
            WHERE deleted_at IS NULL
            ORDER BY title
            `)
    }

    async deleteProduct(id: string): Promise<void>  {
        if (!this.db) throw new Error('Db is not initialized')

        await this.db.runAsync('UPDATE products SET deleted_at = ? WHERE id = ?', [
            Date.now(),
            id
        ])
    }

    async restoreProduct(id: string): Promise<void>  {
        if (!this.db) throw new Error('Db is not initialized')

        await this.db.runAsync('UPDATE products SET deleted_at = NULL WHERE id = ?', [
            id
        ])
    }
}

export const dbManager = new DatabaseManager()