import SearchBox from "../SearchBox/SearchBox";

type MobileSearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileSearchModal({
  isOpen,
  onClose,
}: MobileSearchModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-card p-4 pt-5 shadow-lg">
        <div className="flex items-center gap-3">
          <SearchBox isMobile={true} onClose={onClose} />
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-primary font-medium px-3 shrink-0"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}