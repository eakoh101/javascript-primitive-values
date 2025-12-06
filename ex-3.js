// Exercise #3: Uploading Progress

let totalFileSize = 250000;
let uploadedSize = 30000;


// Start coding here
let uploadProgress = 1-[(totalFileSize - uploadedSize)/totalFileSize] ;
uploadProgress = uploadProgress * 100;
console.log(uploadProgress);


