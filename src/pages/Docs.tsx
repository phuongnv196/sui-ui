import React, { useState } from 'react';
import { AlertExamples } from './components/AlertExamples';
import { TagExamples } from './components/TagExamples';
import { AvatarExamples } from './components/AvatarExamples';
import { ProgressExamples } from './components/ProgressExamples';
import { TooltipExamples } from './components/TooltipExamples';
import { ModalExamples } from './components/ModalExamples';
import { DropdownExamples } from './components/DropdownExamples';
import { TabsExamples } from './components/TabsExamples';
import { AccordionExamples } from './components/AccordionExamples';
import { DrawerExamples } from './components/DrawerExamples';
import { SkeletonExamples } from './components/SkeletonExamples';
import { BreadcrumbExamples } from './components/BreadcrumbExamples';
import { PaginationExamples } from './components/PaginationExamples';
import { GridExamples } from './components/GridExamples';
import { BadgeExamples } from './components/BadgeExamples';
import { CardExamples } from './components/CardExamples';
import { InputExamples } from './components/InputExamples';
import { ButtonExamples } from './components/ButtonExamples';

import { CodeExamples } from './components/CodeExamples';
import { TextEditorExamples } from './components/TextEditorExamples';
import Icon from '../components/Icon/Icon';

interface ComponentSection {
  id: string;
  label: string;
  component: React.ReactNode;
}

import { ColorPickerExamples } from './components/ColorPickerExamples';

const COMPONENT_SECTIONS: ComponentSection[] = [
  { id: 'button', label: 'Button', component: <ButtonExamples /> },
  { id: 'badge', label: 'Badge', component: <BadgeExamples /> },
  { id: 'card', label: 'Card', component: <CardExamples /> },
  { id: 'code', label: 'Code', component: <CodeExamples /> },
  { id: 'colorpicker', label: 'ColorPicker', component: <ColorPickerExamples /> },
  { id: 'texteditor', label: 'TextEditor', component: <TextEditorExamples /> },
  { id: 'input', label: 'Input', component: <InputExamples /> },
  { id: 'alert', label: 'Alert', component: <AlertExamples /> },
  { id: 'tag', label: 'Tag', component: <TagExamples /> },
  { id: 'avatar', label: 'Avatar', component: <AvatarExamples /> },
  { id: 'progress', label: 'Progress', component: <ProgressExamples /> },
  { id: 'tooltip', label: 'Tooltip', component: <TooltipExamples /> },
  { id: 'modal', label: 'Modal', component: <ModalExamples /> },
  { id: 'dropdown', label: 'Dropdown', component: <DropdownExamples /> },
  { id: 'tabs', label: 'Tabs', component: <TabsExamples /> },
  { id: 'accordion', label: 'Accordion', component: <AccordionExamples /> },
  { id: 'drawer', label: 'Drawer', component: <DrawerExamples /> },
  { id: 'skeleton', label: 'Skeleton', component: <SkeletonExamples /> },
  { id: 'breadcrumb', label: 'Breadcrumb', component: <BreadcrumbExamples /> },
  { id: 'pagination', label: 'Pagination', component: <PaginationExamples /> },
  { id: 'grid', label: 'Grid', component: <GridExamples /> },
];

export const Docs = () => {
  const [currentSection, setCurrentSection] = useState<string>(COMPONENT_SECTIONS[0].id);

  const handleSectionChange = (sectionId: string) => {
    setCurrentSection(sectionId);
  };

  const getCurrentComponent = () => {
    const section = COMPONENT_SECTIONS.find(s => s.id === currentSection);
    return section?.component;
  };

  return (
    <div className="docs-layout">
      <aside className="docs-sidebar">
        <div className="sidebar-title">Components</div>
        <ul className="sidebar-list">
          {COMPONENT_SECTIONS.map(section => (
            <li
              key={section.id}
              className={section.id === currentSection ? 'sidebar-item active' : 'sidebar-item'}
              onClick={() => handleSectionChange(section.id)}
            >
              <span className="sidebar-item-label">{section.label}</span>
              <span className="sidebar-item-code">{`<${section.label} />`}</span>
            </li>
          ))}
        </ul>
      </aside>
      <main className="docs-main-content">
        {getCurrentComponent()}
      </main>
      <style>{`
        .docs-layout {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
        }
        .docs-sidebar {
          width: 260px;
          min-width: 260px;
          max-width: 260px;
          background: #fff;
          border-right: 1px solid #e2e8f0;
          padding: 2rem 1rem 2rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .sidebar-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .sidebar-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .sidebar-item {
          padding: 0.5rem 1rem;
          border-radius: 0.375rem;
          cursor: pointer;
          color: #334155;
          transition: background 0.15s, color 0.15s;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .sidebar-item-label {
          font-size: 1rem;
        }
        .sidebar-item-code {
          font-family: 'Fira Mono', 'Consolas', 'Menlo', monospace;
          font-size: 0.85rem;
          color: #64748b;
          background: #f1f5f9;
          padding: 2px 8px;
          border-radius: 0.25rem;
        }
        .sidebar-item.active, .sidebar-item:hover {
          background: #e0e7ef;
          color: #2563eb;
        }
        .docs-main-content {
          flex: 1 1 0;
          min-width: 0;
          max-width: 1000px;
          width: 1000px;
          padding: 2rem 3rem;
          background: #fff;
          border-radius: 0.5rem;
          margin: 2rem;
          box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.07);
          min-height: 80vh;
        }
        @media (max-width: 900px) {
          .docs-layout {
            flex-direction: column;
          }
          .docs-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid #e2e8f0;
            flex-direction: row;
            padding: 1rem;
            gap: 0.5rem;
            overflow-x: auto;
          }
          .sidebar-list {
            flex-direction: row;
            gap: 0.5rem;
          }
          .docs-main-content {
            margin: 1rem 0;
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};
