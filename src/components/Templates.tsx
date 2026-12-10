import React from 'react';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon, StarIcon } from '@heroicons/react/24/outline';
import CopyButton from './CopyButton';
import { templates, installCommand } from '@/data/templates';
import { GITHUB_URL } from '@/lib/site';

export const TemplateGrid: React.FC = () => (
  <div className="grid grid-cols-1 lg-grid-cols-3 gap-8">
    {templates.map((template, index) => (
      <article
        key={template.id}
        className={`relative bg-white rounded-2xl border border-gray-200 hover-border-primary-200 hover-shadow-xl transition-all duration-300 overflow-hidden animate-fade-up ${
          template.popular ? 'ring-2 ring-primary-200' : ''
        }`}
        style={{ animationDelay: `${index * 0.08}s` }}
      >
        {/* Badges */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 items-end">
          {template.popular && (
            <div className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <StarIcon className="h-3 w-3" />
              Popular
            </div>
          )}
          {template.isNew && (
            <div className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium">
              New
            </div>
          )}
        </div>

        <div className="p-8">
          {/* Icon */}
          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${template.color} text-white mb-6`}>
            <template.icon className="h-6 w-6" />
          </div>

          {/* Title & Description */}
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            <Link href={`/templates/${template.slug}`} className="hover-text-primary-600 transition-colors">
              {template.name}
            </Link>
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{template.description}</p>

          {/* Tags */}
          <ul className="flex flex-wrap gap-2 mb-6" aria-label="Technologies">
            {template.tags.map((tag) => (
              <li
                key={tag}
                className="tag-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Features */}
          <div className="mb-8">
            <h4 className="font-semibold text-gray-900 mb-3">Features:</h4>
            <ul className="space-y-2">
              {template.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <CopyButton
              text={`${installCommand(template)} --yes`}
              label={`Copy ${template.name} command`}
              className="flex-1 bg-gray-900 hover-bg-gray-800 text-white px-4 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Copy Command
            </CopyButton>
            <Link
              href={`/templates/${template.slug}`}
              className="px-4 py-3 border border-gray-300 hover-border-gray-400 text-gray-700 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              Details
              <span className="sr-only"> about {template.name}</span>
            </Link>
          </div>
        </div>

        {/* Command Preview */}
        <div className="bg-gray-900 text-gray-300 p-4 font-mono text-sm">
          <span className="text-gray-500">$</span> {installCommand(template)}
        </div>
      </article>
    ))}
  </div>
);

export const RequestTemplateCta: React.FC = () => (
  <div className="text-center mt-16">
    <p className="text-gray-600 mb-6">
      Can&apos;t find what you&apos;re looking for? We&apos;re always adding new templates!
    </p>
    <a
      href={`${GITHUB_URL}/discussions`}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-secondary"
    >
      Request a Template
      <ArrowTopRightOnSquareIcon className="h-4 w-4" />
    </a>
  </div>
);

const Templates: React.FC = () => {
  return (
    <section id="templates" className="py-20 bg-gray-50">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg-text-5xl font-bold text-gray-900 mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Starting Point
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {templates.length} production-ready templates built with modern technologies and best practices.
            Each template is carefully crafted and regularly updated.
          </p>
        </div>

        <TemplateGrid />
        <RequestTemplateCta />
      </div>
    </section>
  );
};

export default Templates;
