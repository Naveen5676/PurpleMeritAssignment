import { Suspense, lazy, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { User, Warning } from '@phosphor-icons/react'

import { useAuthFlow } from '../../context/useAuthFlow'
import {
  profilePhotoFileSchema,
  profileSchema,
} from '../../schemas/authSchemas'
import { AuthLayout } from '../../components/ui/AuthLayout'
import { TextField } from '../../components/ui/TextField'
import { Button } from '../../components/ui/Button'

// Lazy-load CropPhotoModal (and react-easy-crop) only when a user picks a photo
const CropPhotoModal = lazy(() =>
  import('../../components/ui/CropPhotoModal').then((mod) => ({
    default: mod.CropPhotoModal,
  })),
)

/**
 * 3f — Profile Completion (Creator) — PRO-001 / PRO-002 / Upload Error (1:1680)
 * Allows picking a local PNG/JPG photo, validates via Zod, stores it locally as a Blob URL
 * inside react-hook-form (URL.createObjectURL), and previews it inside the UI-only Crop Modal.
 */
export function ProfileCompletionPage() {
  const navigate = useNavigate()
  const { flowData, updateFlowData } = useAuthFlow()
  const fileInputRef = useRef(null)

  // Temporary pending upload while the Crop Photo modal is open
  const [pendingPhoto, setPendingPhoto] = useState(null)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      avatarUrl: flowData.profile.avatarUrl || '',
      avatarName: flowData.profile.avatarName || '',
      avatarFile: undefined,
      firstName: flowData.profile.firstName || '',
      lastName: flowData.profile.lastName || '',
      username: flowData.profile.username || '',
    },
    mode: 'onTouched',
  })

  const avatarUrl = useWatch({ control, name: 'avatarUrl' })
  const avatarName = useWatch({ control, name: 'avatarName' })
  const firstName = useWatch({ control, name: 'firstName' })
  const lastName = useWatch({ control, name: 'lastName' })
  const username = useWatch({ control, name: 'username' })

  const isReadyToContinue =
    Boolean(firstName?.trim()) &&
    Boolean(lastName?.trim()) &&
    Boolean(username?.trim())

  /** Opens the native OS file picker to select a local photo */
  const handlePickPhotoClick = () => {
    fileInputRef.current?.click()
  }

  /**
   * Validates the chosen file with Zod (PNG/JPG, <= 5MB) and creates a local Blob URL.
   * No upload or canvas-cropping backend logic — Blob URL is kept locally in form state.
   */
  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    // Reset input value so picking the same file again still triggers onChange
    event.target.value = ''
    if (!file) return

    const validation = profilePhotoFileSchema.safeParse(file)
    if (!validation.success) {
      const message =
        validation.error.issues[0]?.message ||
        'This file is too large. Please use a PNG or JPG under 5MB.'
      setError('avatarUrl', { type: 'manual', message })
      return
    }

    clearErrors('avatarUrl')

    // Create a local Blob URL (recommended lightweight browser-local preview format)
    const blobUrl = URL.createObjectURL(file)
    setPendingPhoto({ file, blobUrl, name: file.name })
  }

  /** Cancels pending photo modal and revokes its temporary Blob URL */
  const handleCancelCrop = () => {
    if (pendingPhoto?.blobUrl && pendingPhoto.blobUrl !== avatarUrl) {
      URL.revokeObjectURL(pendingPhoto.blobUrl)
    }
    setPendingPhoto(null)
  }

  /** Commits the cropped local Blob URL and File metadata into react-hook-form */
  const handleSavePhoto = (croppedBlobUrl) => {
    if (!pendingPhoto) return

    // Revoke previous saved Blob URL if replacing an existing photo
    if (avatarUrl && avatarUrl.startsWith('blob:') && avatarUrl !== croppedBlobUrl) {
      URL.revokeObjectURL(avatarUrl)
    }

    // Revoke uncropped temporary Blob URL once the cropped Blob has been produced
    if (
      pendingPhoto.blobUrl &&
      pendingPhoto.blobUrl.startsWith('blob:') &&
      pendingPhoto.blobUrl !== croppedBlobUrl
    ) {
      URL.revokeObjectURL(pendingPhoto.blobUrl)
    }

    setValue('avatarUrl', croppedBlobUrl, {
      shouldDirty: true,
      shouldValidate: true,
    })
    setValue('avatarName', pendingPhoto.name, { shouldDirty: true })
    setValue('avatarFile', pendingPhoto.file, { shouldDirty: true })
    setPendingPhoto(null)
  }

  /** Clears the locally stored Blob photo from react-hook-form */
  const handleRemovePhoto = () => {
    if (avatarUrl && avatarUrl.startsWith('blob:')) {
      URL.revokeObjectURL(avatarUrl)
    }
    setValue('avatarUrl', '', { shouldDirty: true })
    setValue('avatarName', '', { shouldDirty: true })
    setValue('avatarFile', undefined, { shouldDirty: true })
    clearErrors('avatarUrl')
  }

  const onSubmit = (values) => {
    updateFlowData({
      profile: {
        avatarUrl: values.avatarUrl || '',
        avatarName: values.avatarName || '',
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        username: values.username.trim().toLowerCase(),
      },
    })
    navigate('/website-preview')
  }

  const avatarError = errors.avatarUrl?.message

  return (
    <>
      <AuthLayout variant="frosted" cardSize="profile">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col items-center gap-[24px] px-6 py-10 font-inter sm:px-[40px] sm:py-[48px]"
        >
          {/* Hidden native file picker restricted to PNG/JPG */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-[8px] text-center">
            <h1 className="text-[28px] font-bold leading-normal text-[var(--text-primary)]">
              Complete your profile
            </h1>
            <p className="text-[14px] font-normal leading-normal text-[var(--text-secondary)]">
              This is how fans will see you.
            </p>
          </div>

          {/* Avatar Upload Slot: PRO-001 (empty), Upload Error (1:1680), or PRO-002 (Blob preview) */}
          <div className="flex flex-col items-center gap-[8px]">
            {avatarUrl ? (
              <div className="flex flex-col items-center gap-[6px]">
                <button
                  type="button"
                  onClick={handlePickPhotoClick}
                  aria-label="Replace profile photo"
                  className="size-[85px] cursor-pointer overflow-hidden rounded-full border border-[var(--border-default)] transition hover:opacity-90"
                >
                  <img
                    src={avatarUrl}
                    alt={avatarName || 'Profile preview'}
                    className="size-full object-cover"
                  />
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePickPhotoClick}
                    className="cursor-pointer text-[13px] font-medium leading-normal text-[var(--text-secondary)] underline transition hover:text-[var(--text-primary)]"
                  >
                    Replace Photo
                  </button>
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="cursor-pointer text-[13px] font-medium leading-normal text-[var(--text-tertiary)] underline transition hover:text-[var(--color-error)]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handlePickPhotoClick}
                aria-label="Upload profile photo"
                className="group relative size-[90px] cursor-pointer"
              >
                <div
                  className={`flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9] transition group-hover:bg-[#cfcfd4] ${
                    avatarError ? 'border-2 border-[#e5484d]' : ''
                  }`}
                >
                  <User size={44} weight="regular" className="text-white" />
                </div>
                <span className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-[var(--text-primary)] text-[14px] font-bold leading-none text-white">
                  +
                </span>
              </button>
            )}

            {/* Upload error message matching Figma 3f Upload Error (1:1689) */}
            {avatarError && (
              <div className="flex items-start gap-[6px]" role="alert">
                <Warning
                  size={16}
                  weight="fill"
                  className="mt-0.5 shrink-0 text-[#e5484d]"
                />
                <p className="max-w-[331px] text-center font-inter text-[12px] font-normal leading-normal text-[#9c2226]">
                  {avatarError}
                </p>
              </div>
            )}
          </div>

          {/* First Name + Last Name row (1:1592) */}
          <div className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2">
            <TextField
              id="profile-first-name"
              label="First Name"
              labelClassName="font-inter text-[13px] font-medium leading-normal text-[var(--text-secondary)]"
              placeholder="First name"
              autoComplete="given-name"
              error={errors.firstName?.message}
              className="font-inter"
              {...register('firstName')}
            />

            <TextField
              id="profile-last-name"
              label="Last Name"
              labelClassName="font-inter text-[13px] font-medium leading-normal text-[var(--text-secondary)]"
              placeholder="Last name"
              autoComplete="family-name"
              error={errors.lastName?.message}
              className="font-inter"
              {...register('lastName')}
            />
          </div>

          {/* Username field + live creators.app URL preview (1:1599 - 1:1602) */}
          <div className="flex w-full flex-col items-center gap-[12px]">
            <TextField
              id="profile-username"
              label="Username"
              labelClassName="font-inter text-[13px] font-medium leading-normal text-[var(--text-secondary)]"
              placeholder="Choose a username"
              autoComplete="username"
              error={errors.username?.message}
              className="font-inter"
              {...register('username')}
            />

            <p className="text-center font-inter text-[12px] font-normal leading-normal text-[var(--text-tertiary)]">
              creators.app/{username?.trim().toLowerCase() || 'username'}
            </p>
          </div>

          {/* Brand #592eff Continue button matching 3f PRO-002 (1:1908) */}
          <Button
            type="submit"
            variant="brand"
            disabled={!isReadyToContinue}
            className="font-inter font-medium"
          >
            Continue
          </Button>

          <p className="text-center font-inter text-[12px] text-[var(--text-tertiary)]">
            UI preview — photo is stored locally in your browser as a Blob URL.
          </p>
        </form>
      </AuthLayout>

      {/* Lazy-loaded Crop Photo modal (1:2506) displaying the selected local Blob URL */}
      {pendingPhoto && (
        <Suspense fallback={null}>
          <CropPhotoModal
            key={pendingPhoto.blobUrl}
            isOpen
            previewSrc={pendingPhoto.blobUrl}
            onCancel={handleCancelCrop}
            onSave={handleSavePhoto}
          />
        </Suspense>
      )}
    </>
  )
}
