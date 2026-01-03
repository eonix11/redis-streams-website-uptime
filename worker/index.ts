import { createClient } from "redis";
import client from 'store';

async function main() {
    while (1) {
        const client = await createClient({
            url: "redis://localhost:6379"
        }).on("error", (err) => console.log("Redis client err:", err)).connect()

        const res = client.xReadGroup('india', 'india-1', {
            key: 'website:uptime',
            id: '>'
        }, {
            COUNT: 2
        });

        const websitesToTrack = res[0].messages;
        websitesToTrack.forEach(website => {
            const startTime = Date.now();
            axios.get(website)
                .then(() => {
                    client.websiteTick.create({
                        status: 'UP',
                        response_time_ms: Date.now() - startTime,
                        region_id: 'india',
                        website_id: website.id
                    })
                })
                .catch(() => {

                })
        });
    }
}

main()