import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Stage, Layer, Image, Text, Transformer } from 'react-konva';
import useImage from 'use-image';
import Konva from 'konva';
export interface TextNode {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  fill: string;
  fontStyle: string;
}
interface EditorCanvasProps {
  imageUrl: string;
  width: number;
  height: number;
  textNodes: TextNode[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onChange: (id: string, newAttrs: Partial<TextNode>) => void;
  filters: string[]; // 'Grayscale', 'Sepia', 'Invert'
  brightness: number;
}
export const EditorCanvas = forwardRef((props: EditorCanvasProps, ref) => {
  const { imageUrl, width, height, textNodes, selectedId, onSelect, onChange, filters, brightness } = props;
  const [image] = useImage(imageUrl, 'anonymous');
  const imageRef = useRef<Konva.Image>(null);
  const stageRef = useRef<Konva.Stage>(null);
  const trRef = useRef<Konva.Transformer>(null);
  useImperativeHandle(ref, () => ({
    getStage: () => stageRef.current,
    exportImage: () => {
      if (!stageRef.current) return null;
      return stageRef.current.toDataURL({ pixelRatio: 2 });
    }
  }));
  useEffect(() => {
    if (imageRef.current) {
      imageRef.current.cache();
    }
  }, [image, filters, brightness]);
  useEffect(() => {
    if (selectedId && trRef.current && stageRef.current) {
      const selectedNode = stageRef.current.findOne('#' + selectedId);
      if (selectedNode) {
        trRef.current.nodes([selectedNode]);
        trRef.current.getLayer()?.batchDraw();
      }
    }
  }, [selectedId]);
  const konvaFilters = filters.map(f => {
    if (f === 'Grayscale') return Konva.Filters.Grayscale;
    if (f === 'Sepia') return Konva.Filters.Sepia;
    if (f === 'Invert') return Konva.Filters.Invert;
    if (f === 'Brighten') return Konva.Filters.Brighten;
    return null;
  }).filter(Boolean) as any[];
  return (
    <div className="relative overflow-hidden rounded-2xl bg-black/40 border border-white/10">
      <Stage
        width={width}
        height={height}
        ref={stageRef}
        onMouseDown={(e) => {
          const clickedOnEmpty = e.target === e.target.getStage();
          if (clickedOnEmpty) onSelect(null);
        }}
      >
        <Layer>
          {image && (
            <Image
              ref={imageRef}
              image={image}
              width={width}
              height={height}
              filters={konvaFilters}
              brightness={brightness}
            />
          )}
          {textNodes.map((node) => (
            <Text
              key={node.id}
              id={node.id}
              text={node.text}
              x={node.x}
              y={node.y}
              fontSize={node.fontSize}
              fill={node.fill}
              fontStyle={node.fontStyle}
              draggable
              onClick={() => onSelect(node.id)}
              onTap={() => onSelect(node.id)}
              onDragEnd={(e) => {
                onChange(node.id, {
                  x: e.target.x(),
                  y: e.target.y(),
                });
              }}
              onTransformEnd={(e) => {
                const textNode = e.target as Konva.Text;
                const scaleX = textNode.scaleX();
                textNode.scaleX(1);
                textNode.scaleY(1);
                onChange(node.id, {
                  x: textNode.x(),
                  y: textNode.y(),
                  fontSize: Math.max(5, textNode.fontSize() * scaleX),
                });
              }}
            />
          ))}
          {selectedId && (
            <Transformer
              ref={trRef}
              boundBoxFunc={(oldBox, newBox) => {
                if (newBox.width < 5 || newBox.height < 5) return oldBox;
                return newBox;
              }}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
});
EditorCanvas.displayName = 'EditorCanvas';