export function postAI(http, baseUrl, parmas) {
    return http.post(baseUrl.voiceUrl + `voice/analysis`, parmas)
}