export const handleError = (err, _request, response, _next) => {
    return response.status(err.code || 500).json({
        message: err.message || "Internal Server Error",
    })
}

export const handle404 = (_request, response) => {
    return response.status(404).json({
        message: "Route Not Found",
    })
}