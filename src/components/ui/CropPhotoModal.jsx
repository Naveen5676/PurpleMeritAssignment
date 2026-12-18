import { useState } from 'react'
import Cropper from 'react-easy-crop'
import 'react-easy-crop/react-easy-crop.css'
import { Image as ImageIcon } from '@phosphor-icons/react'

import sampleAvatar from '../../assets/sample-avatar.jpg'
import { getCroppedBlobUrl } from '../../utils/cropImage'
import { Button } from './Button'

/**
 * Crop Photo modal matching Figma 3f — Crop Photo (After Upload) (1:2506).
 * Powered by react-easy-crop for drag-to-pan, touch/wheel zoom, and circular mask.
 * Clicking "Save Photo" exports the exact cropped region locally as a Blob URL.
 */
export function CropPhotoModal({ isOpen, previewSrc, onCancel, onSave }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  if (!isOpen) return null

  const displayImage = previewSrc || sampleAvatar

  const handleConfirmSave = async () => {
    if (!croppedAreaPixels) {
      onSave(displayImage)
      return
    }
    try {
      setIsSaving(true)
      const croppedBlobUrl = await getCroppedBlobUrl(
        displayImage,
        croppedAreaPixels,
      )
      onSave(croppedBlobUrl)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="crop-modal-title"
    >
      <div className="flex w-full max-w-[440px] flex-col items-center gap-[20px] rounded-[20px] bg-[var(--surface-raised)] p-[32px] font-inter shadow-[0px_12px_40px_0px_#00000040]">
        <h2
          id="crop-modal-title"
          className="text-[22px] font-bold leading-normal text-[var(--text-primary)]"
        >
          Crop your photo
        </h2>

        <p className="text-center text-[13px] font-normal leading-normal text-[var(--text-secondary)]">
          Drag to reposition or use the slider to zoom. Best with PNG or JPG at least 300 × 300px.
        </p>

        {/* 376x376 interactive circular cropper powered by react-easy-crop */}
        <div className="relative aspect-square w-full max-w-[376px] overflow-hidden rounded-[12px] bg-[#18171d]">
          <Cropper
            image={displayImage}
            crop={crop}
            zoom={zoom}
            minZoom={1}
            maxZoom={3}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, pixels) => setCroppedAreaPixels(pixels)}
            style={{
              cropAreaStyle: {
                border: '2px solid #ffffff',
                color: 'rgba(0, 0, 0, 0.48)',
              },
            }}
          />
        </div>

        {/* Zoom slider matching Figma 1:2535 */}
        <div className="flex w-full items-center gap-[14px]">
          <ImageIcon
            size={16}
            className="shrink-0 text-[var(--text-secondary)]"
          />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom photo"
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#e2e0e6] accent-[#18171d]"
          />
          <ImageIcon
            size={20}
            className="shrink-0 text-[var(--text-primary)]"
          />
        </div>

        {/* Cancel / Save Photo actions */}
        <div className="flex w-full items-center gap-[12px]">
          <button
            type="button"
            disabled={isSaving}
            onClick={onCancel}
            className="flex-1 cursor-pointer py-[14px] text-center text-[14px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] disabled:opacity-50"
          >
            Cancel
          </button>
          <Button
            type="button"
            variant="dark"
            disabled={isSaving}
            onClick={handleConfirmSave}
            className="flex-1 font-inter font-medium"
          >
            {isSaving ? 'Saving…' : 'Save Photo'}
          </Button>
        </div>
      </div>
    </div>
  )
}
