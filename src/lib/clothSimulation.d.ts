export interface ClothPhotoOptions {
  container: HTMLElement;
  imageUrl: string;
  onReady?: () => void;
  onError?: () => void;
  onDragChange?: (isDragging: boolean) => void;
  onHoverChange?: (isHovered: boolean) => void;
}

export interface ClothPhotoHandle {
  destroy: () => void;
  reset: () => void;
}

export function mountClothPhoto(options: ClothPhotoOptions): ClothPhotoHandle;
