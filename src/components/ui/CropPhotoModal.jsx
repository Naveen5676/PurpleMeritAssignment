import { useState } from 'react'
import { Image as ImageIcon } from '@phosphor-icons/react'
import sampleAvatar from '../../assets/sample-avatar.png'
import { Button } from './Button'

/**
 * UI-only Crop Photo modal matching Figma 3f — Crop Photo (After Upload) (1:2506).
 * Displays the user's selected local Blob URL inside the circular crop ring with a zoom slider UI.
 * Clicking "Save Photo" closes the modal and confirms the Blob preview URL (no canvas processing).
 */
export function CropPhotoModal({ isOpen, previewSrc, onCancel, onSave }) {
  // Visual-only zoom slider value for previewing the UI control
  const [zoom, setZoom] = useState(1)

  if (!isOpen) return null

  const displayImage = previewSrc || sampleAvatar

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
          For best results, use a PNG or JPG image at least 300 × 300px.
        </p>

        {/* 376x376 preview area with circular crop ring mask */}
        <div className="relative aspect-square w-full max-w-[376px] overflow-hidden rounded-[12px] bg-[#18171d]">
          <img
            src={displayImage}
            alt="Crop preview"
            style={{ transform: `scale(${zoom})` }}
            className="size-full object-cover transition-transform duration-150"
          />
          {/* Dimmed outer mask leaving a crisp 280px-equivalent circular window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="size-[74.5%] rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
          </div>
        </div>

        {/* Zoom slider matching Figma 1:2535 */}
        <div className="flex w-full items-center gap-[14px]">
          <ImageIcon
            size={16}
            className="shrink-0 text-[var(--text-secondary)]"
          />
          <input
            type="range"
            min="1"
            max="2.2"
            step="0.05"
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
            onClick={onCancel}
            className="flex-1 cursor-pointer py-[14px] text-center text-[14px] font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            Cancel
          </button>
          <Button
            type="button"
            variant="dark"
            onClick={() => onSave(displayImage)}
            className="flex-1 font-inter font-medium"
          >
            Save Photo
          </Button>
        </div>
      </div>
    </div>
  )
}
