import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const TranslateNode = ({ id, data, onDataChange, onDelete }) => {
  const handleSourceLangChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'sourceLang', e.target.value);
    }
  };

  const handleTargetLangChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'targetLang', e.target.value);
    }
  };

  const handleStyleChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'style', e.target.value);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Translate"
      icon="🌐"
      color="teal"
      inputs={[{ id: 'source-text' }]}
      outputs={[{ id: 'translated-text' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-sm font-medium text-gray-700">
            From
            <select
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              value={data?.sourceLang || 'en'}
              onChange={handleSourceLangChange}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="zh">Chinese</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-gray-700">
            To
            <select
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              value={data?.targetLang || 'es'}
              onChange={handleTargetLangChange}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="zh">Chinese</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-medium text-gray-700">
          Translation Style
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            value={data?.style || 'formal'}
            onChange={handleStyleChange}
          >
            <option value="formal">Formal</option>
            <option value="informal">Informal</option>
            <option value="technical">Technical</option>
            <option value="creative">Creative</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};