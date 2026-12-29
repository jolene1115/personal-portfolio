import FolderIcon, { type FolderName } from './FolderIcon'

type DesktopIconProps = {
  name: FolderName
  onOpen: () => void
}

export default function DesktopIcon({ name, onOpen }: DesktopIconProps) {
  return (
    <button type="button" onClick={onOpen} className="desktop-folder">
      <FolderIcon name={name} />
      <span className="text-sm">{name}</span>
    </button>
  )
}
