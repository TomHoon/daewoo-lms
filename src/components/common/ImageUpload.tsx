'use client';

import { useRef, type DragEvent } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import type { UploadedImage } from '@/types/course';

export function ImageUpload({ id, images, multiple, onFiles, onRemove, emptyLabel }: { id: string; images: UploadedImage[]; multiple?: boolean; onFiles: (files: File[]) => void; onRemove: (id: string) => void; emptyLabel: string }) {
  const input = useRef<HTMLInputElement>(null);
  function drop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    onFiles(Array.from(event.dataTransfer.files).slice(0, multiple ? undefined : 1));
  }
  return <div className="upload-block">
    <div className="upload-drop" onDragOver={event => event.preventDefault()} onDrop={drop}>
      <ImagePlus size={28} /><strong>{emptyLabel}</strong><span>이미지를 끌어놓거나 파일을 선택하세요. JPG, PNG, WebP, GIF</span>
      <button className="btn secondary" type="button" onClick={() => input.current?.click()}>{images.length && !multiple ? '이미지 변경' : '파일 선택'}</button>
      <input ref={input} id={id} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple={multiple} onChange={event => { onFiles(Array.from(event.target.files ?? [])); event.target.value = ''; }} />
    </div>
    {!!images.length && <div className="upload-previews">{images.map(image => <div className="upload-preview" key={image.id}>
      <img src={image.previewUrl} alt={image.file.name} />
      <div><strong title={image.file.name}>{image.file.name}</strong><small>{(image.file.size / 1024).toFixed(1)} KB</small></div>
      <button type="button" className="icon-button" aria-label={`${image.file.name} 삭제`} onClick={() => onRemove(image.id)}><Trash2 size={17} /></button>
    </div>)}</div>}
  </div>;
}
