
export function errorHandler(error?: any): string {

    let code = ''

    if (
    error &&
    error.response &&
    error.response.data &&
    error.response.data.code
  ) {
    code = error.response.data.code
  }

  switch (code) {
    
    case 'INCORRECT_CREDENTIALS':
      return 'Wrong username or password.'

    case 'INVALID_DATA':
      return 'Invalid data sent to server.'

    case 'BAD_IMAGE_DATA':
      return 'Invalid image data.'

    case 'LOGGED_IN':
      return 'You are already logged in.'

    case 'DUPLICATE_USERNAME':
      return 'This username is already taken.'

    
    case 'NOT_AUTHENTICATED':
      return 'You need to be logged in to do this.'

    case 'NOT_YOURS':
      return 'You can only modify your own items.'

    case 'OUT_OF_STOCK':
      return 'This product is out of stock.'

    default:
      return 'Something went wrong. Please try again.'
  }
}
