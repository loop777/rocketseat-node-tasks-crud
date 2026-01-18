export function buildRoutePath(path) {
    const roadParametersRegex = /:([a-zA-Z]+)/g
    const pathWithParams = path.replaceAll(roadParametersRegex, '(?<$1>[a-z0-9\-_]+)')

    const pathRegex = RegExp(`^${pathWithParams}(?<query>\\?(.*))?$`)

    return pathRegex
}