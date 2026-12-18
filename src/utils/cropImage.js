/**
 * Loads an image source (e.g., local Blob URL) into an HTMLImageElement.
 */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.addEventListener('load', () => resolve(img))
    img.addEventListener('error', (err) => reject(err))
    img.src = src
  })
}

/**
 * Renders the pixel crop rectangle returned by react-easy-crop onto an offscreen canvas
 * and exports it locally as a Blob URL (no backend upload).
 */
export async function getCroppedBlobUrl(imageSrc, croppedAreaPixels, outputSize = 400) {
  const image = await loadImage(imageSrc)
  const canvas = document.createElement('canvas')
  canvas.width = outputSize
  canvas.height = outputSize

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context')
  }

  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    outputSize,
    outputSize,
  )

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Canvas failed to produce image blob'))
          return
        }
        resolve(URL.createObjectURL(blob))
      },
      'image/png',
      0.95,
    )
  })
}
