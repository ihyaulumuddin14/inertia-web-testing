import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
    stages: [
        { duration: "10s", target: 10 },
        { duration: "20s", target: 20 },
        { duration: "10s", target: 0 },
    ],
};

const BASE_URL = "http://127.0.0.1:8000";

export default function () {
    // Homepage
    const homeRes = http.get(`${BASE_URL}/`);

    check(homeRes, {
        "Homepage loaded": (r) => r.status === 200,
    });

    // Posts index
    const postsRes = http.get(`${BASE_URL}/posts`);

    check(postsRes, {
        "Posts page loaded": (r) => r.status === 200,
    });

    // Post detail
    const detailRes = http.get(`${BASE_URL}/posts/1`);

    check(detailRes, {
        "Post detail loaded": (r) => r.status === 200,
    });

    sleep(1);
}