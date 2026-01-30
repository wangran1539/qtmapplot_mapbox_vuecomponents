// 1、上传文件（新增/覆盖）：http://192.168.3.11:9990/file/uploadC3DFile
// POST
// file: 文件体
// fileName：文件名，自己命名
// bucketName：桶名，为空就用默认桶，建议不要写
// pathName：路径名，可以考虑写死，比方写成c3d

// 2、删除文件：http://192.168.3.11:9990/file/deleteC3DFile
// POST
// fileName：文件名，自己命名
// bucketName：桶名，为空就用默认桶，建议不要写
// pathName：路径名，可以考虑写死，比方写成c3d
// 以上三个参数，与上传时的保持一致就可以

// 3、获取文件：http://192.168.3.11:9990/file/getC3DFile
// GET
// fileName：文件名，自己命名
// bucketName：桶名，为空就用默认桶，建议不要写
// pathName：路径名，可以考虑写死，比方写成c3d
// 以上三个参数，与上传时的保持一致就可以

// 上传文件（新增/覆盖）
export function nodeRestoreData(http, baseUrl, parmas) {
    return http.post(baseUrl.qtT3dFileUrl + '/file/uploadC3DFile', parmas, {
        headers:{
            'Content-type':'multipart/form-data'
        }
    })
}