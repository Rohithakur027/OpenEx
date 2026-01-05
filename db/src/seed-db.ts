const { Client } = require('pg');

const client = new Client({
    user: 'your_user',
    host: 'localhost',
    database: 'my_database',
    password: 'your_password',
    port: 5432,
});

async function initializeDB() {
    await client.connect();

    // Drop and create table
    await client.query(`
        DROP TABLE IF EXISTS "tata_prices" CASCADE;
        CREATE TABLE "tata_prices"(
            time            TIMESTAMP WITH TIME ZONE NOT NULL,
            price           DOUBLE PRECISION,
            volume          DOUBLE PRECISION,
            currency_code   VARCHAR (10)
        );
    `);

    // Create hypertable (only 2 parameters)
    await client.query(`
        SELECT create_hypertable('tata_prices', 'time');
    `);

    // Insert sample price data for TATA_INR
    console.log("Inserting sample price data...");

    // Generate sample data for the last 30 days with realistic price movements
    const basePrice = 750; // Base price around ₹750
    const now = new Date();
    const sampleData = [];

    for (let i = 30; i >= 0; i--) {
        const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);

        // Generate 24 hourly prices per day with some volatility
        for (let hour = 0; hour < 24; hour++) {
            const hourTime = new Date(date.getTime() + hour * 60 * 60 * 1000);

            // Add some random volatility (±5%)
            const volatility = (Math.random() - 0.5) * 0.1; // -5% to +5%
            const price = basePrice * (1 + volatility);

            // Random volume between 100-1000
            const volume = Math.random() * 900 + 100;

            sampleData.push({
                time: hourTime.toISOString(),
                price: price.toFixed(2),
                volume: volume.toFixed(2),
                currency_code: 'INR'
            });
        }
    }

    // Insert data in batches
    const batchSize = 100;
    for (let i = 0; i < sampleData.length; i += batchSize) {
        const batch = sampleData.slice(i, i + batchSize);
        const values = batch.map(d => `('${d.time}', ${d.price}, ${d.volume}, '${d.currency_code}')`).join(', ');

        await client.query(`
            INSERT INTO tata_prices (time, price, volume, currency_code)
            VALUES ${values}
        `);
    }

    console.log(`Inserted ${sampleData.length} sample price records`);

    // Create materialized views with all required fields
    await client.query(`
        CREATE MATERIALIZED VIEW IF NOT EXISTS klines_1m AS
        SELECT
            time_bucket('1 minute', time) AS bucket,
            first(price, time) AS open,
            max(price) AS high,
            min(price) AS low,
            last(price, time) AS close,
            sum(volume) AS volume,
            sum(volume * price) AS quotevolume,
            count(*) AS trades,
            min(time) AS start,
            max(time) AS end,
            currency_code
        FROM tata_prices
        GROUP BY bucket, currency_code
        ORDER BY bucket;
    `);

    await client.query(`
        CREATE MATERIALIZED VIEW IF NOT EXISTS klines_1h AS
        SELECT
            time_bucket('1 hour', time) AS bucket,
            first(price, time) AS open,
            max(price) AS high,
            min(price) AS low,
            last(price, time) AS close,
            sum(volume) AS volume,
            sum(volume * price) AS quotevolume,
            count(*) AS trades,
            min(time) AS start,
            max(time) AS end,
            currency_code
        FROM tata_prices
        GROUP BY bucket, currency_code
        ORDER BY bucket;
    `);

    await client.query(`
        CREATE MATERIALIZED VIEW IF NOT EXISTS klines_1w AS
        SELECT
            time_bucket('1 week', time) AS bucket,
            first(price, time) AS open,
            max(price) AS high,
            min(price) AS low,
            last(price, time) AS close,
            sum(volume) AS volume,
            sum(volume * price) AS quotevolume,
            count(*) AS trades,
            min(time) AS start,
            max(time) AS end,
            currency_code
        FROM tata_prices
        GROUP BY bucket, currency_code
        ORDER BY bucket;
    `);

    await client.end();
    console.log("Database initialized successfully");
}

initializeDB().catch(console.error);