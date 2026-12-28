'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextStyleKit } from '@tiptap/extension-text-style';
import TextAlign from '@tiptap/extension-text-align';
import Image from '@tiptap/extension-image';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, ListOrdered, Link2, ImagePlus, Undo2, Redo2, Eye, X } from 'lucide-react';
import { sanitizeCourseHtml } from '@/lib/sanitizeCourseHtml';

export function RichTextEditor({ value, onChange, label }: { value: string; onChange: (html: string) => void; label: string }) {
  const [preview, setPreview] = useState(false);
  const [imageError, setImageError] = useState('');
  const imageInput = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const editor = useEditor({
    extensions: [StarterKit.configure({ link: { openOnClick: false } }), TextStyleKit, TextAlign.configure({ types: ['heading', 'paragraph'] }), Image.configure({ allowBase64: true })],
    content: sanitizeCourseHtml(value),
    immediatelyRender: false,
    editorProps: { attributes: { 'aria-label': label } },
    onUpdate: ({ editor: current }) => onChangeRef.current(sanitizeCourseHtml(current.getHTML())),
  });
  useEffect(() => {
    if (editor && sanitizeCourseHtml(editor.getHTML()) !== sanitizeCourseHtml(value)) editor.commands.setContent(sanitizeCourseHtml(value), { emitUpdate: false });
  }, [editor, value]);

  function addLink() {
    if (!editor) return;
    const input = window.prompt('링크 URL을 입력하세요 (https://...)', 'https://');
    if (input === null) return;
    if (!input) { editor.chain().focus().unsetLink().run(); return; }
    try { const url = new URL(input); if (!['http:', 'https:'].includes(url.protocol)) throw new Error('invalid'); editor.chain().focus().setLink({ href: url.toString() }).run(); }
    catch { window.alert('http 또는 https URL을 입력해 주세요.'); }
  }
  function addImage(file: File) {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) { setImageError('JPG, PNG, WebP 또는 GIF 이미지만 사용할 수 있습니다.'); return; }
    setImageError('');
    const reader = new FileReader();
    reader.onload = () => { if (typeof reader.result === 'string') editor?.chain().focus().setImage({ src: reader.result, alt: file.name }).run(); };
    reader.readAsDataURL(file);
  }
  const tool = (title: string, action: () => void, icon: ReactNode, active = false) => <button type="button" className={'editor-tool' + (active ? ' active' : '')} title={title} aria-label={title} onClick={action}>{icon}</button>;

  return <div className="rich-editor">
    <div className="editor-toolbar" role="toolbar" aria-label={`${label} 편집 도구`}>
      <select aria-label="글꼴" defaultValue="" onChange={event => event.target.value && editor?.chain().focus().setFontFamily(event.target.value).run()}><option value="">글꼴</option><option value="Pretendard">기본</option><option value="Arial">Arial</option><option value="Georgia">Georgia</option><option value="Courier New">Courier New</option></select>
      <select aria-label="글자 크기" defaultValue="" onChange={event => event.target.value && editor?.chain().focus().setFontSize(event.target.value).run()}><option value="">크기</option>{[12, 14, 16, 18, 20, 24, 28].map(size => <option key={size} value={`${size}px`}>{size}px</option>)}</select>
      <label className="editor-color" title="글자색">A<input type="color" aria-label="글자색" defaultValue="#202b3b" onChange={event => editor?.chain().focus().setColor(event.target.value).run()} /></label>
      <label className="editor-color background" title="배경색">A<input type="color" aria-label="배경색" defaultValue="#fff59d" onChange={event => editor?.chain().focus().setBackgroundColor(event.target.value).run()} /></label>
      {tool('굵게', () => editor?.chain().focus().toggleBold().run(), <Bold size={16} />, !!editor?.isActive('bold'))}
      {tool('기울임', () => editor?.chain().focus().toggleItalic().run(), <Italic size={16} />, !!editor?.isActive('italic'))}
      {tool('밑줄', () => editor?.chain().focus().toggleUnderline().run(), <Underline size={16} />, !!editor?.isActive('underline'))}
      {tool('왼쪽 정렬', () => editor?.chain().focus().setTextAlign('left').run(), <AlignLeft size={16} />)}
      {tool('가운데 정렬', () => editor?.chain().focus().setTextAlign('center').run(), <AlignCenter size={16} />)}
      {tool('오른쪽 정렬', () => editor?.chain().focus().setTextAlign('right').run(), <AlignRight size={16} />)}
      {tool('글머리 기호', () => editor?.chain().focus().toggleBulletList().run(), <List size={16} />)}
      {tool('번호 목록', () => editor?.chain().focus().toggleOrderedList().run(), <ListOrdered size={16} />)}
      {tool('링크 삽입', addLink, <Link2 size={16} />)}
      {tool('이미지 삽입', () => imageInput.current?.click(), <ImagePlus size={16} />)}
      {tool('실행 취소', () => editor?.chain().focus().undo().run(), <Undo2 size={16} />)}
      {tool('다시 실행', () => editor?.chain().focus().redo().run(), <Redo2 size={16} />)}
      {tool('내용 미리보기', () => setPreview(true), <Eye size={16} />)}
      <input ref={imageInput} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={event => { const file = event.target.files?.[0]; if (file) addImage(file); event.target.value = ''; }} />
    </div>
    <EditorContent editor={editor} aria-label={label} />
    {imageError && <p className="course-error" role="alert">{imageError}</p>}
    {preview && <div className="modal-backdrop" onClick={() => setPreview(false)}><section className="modal editor-preview-modal" role="dialog" aria-modal="true" aria-label={`${label} 미리보기`} onClick={event => event.stopPropagation()}><div className="modal-title"><h2>{label} 미리보기</h2><button className="icon-button" type="button" aria-label="닫기" onClick={() => setPreview(false)}><X size={22} /></button></div><div className="editor-preview" dangerouslySetInnerHTML={{ __html: sanitizeCourseHtml(value) }} /></section></div>}
  </div>;
}
