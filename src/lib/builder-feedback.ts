export const BUILDER_FEEDBACK_MESSAGE_MAX = 1000;
export const BUILDER_FEEDBACK_SECTION_MAX = 160;

export const BUILDER_FEEDBACK_PAGES = [
  { path: "/", label: "Homepage" },
  { path: "/acts", label: "Sfeeracts" },
  { path: "/hoe-het-werkt", label: "Hoe het werkt" },
  { path: "/over-ons", label: "Over ons" },
  { path: "/projecten", label: "Projecten" },
  { path: "/zakelijk-samenwerken", label: "Zakelijk samenwerken" },
  { path: "/contact", label: "Contact" },
  { path: "/admin", label: "Beheer" },
] as const;

export type BuilderFeedbackInput = {
  pagePath: string;
  section: string;
  message: string;
};

export function prepareBuilderFeedback(input: BuilderFeedbackInput, createdBy: string) {
  const page = BUILDER_FEEDBACK_PAGES.find((candidate) => candidate.path === input.pagePath);
  if (!page) return { error: "Kies een pagina binnen de website." } as const;

  const section = input.section.trim();
  const message = input.message.trim();
  if (section.length > BUILDER_FEEDBACK_SECTION_MAX) {
    return { error: `Het onderdeel mag maximaal ${BUILDER_FEEDBACK_SECTION_MAX} tekens bevatten.` } as const;
  }
  if (message.length > BUILDER_FEEDBACK_MESSAGE_MAX) {
    return { error: `De feedback mag maximaal ${BUILDER_FEEDBACK_MESSAGE_MAX} tekens bevatten.` } as const;
  }

  return {
    data: {
      created_by: createdBy,
      page_path: page.path,
      page_label: page.label,
      section,
      message,
    },
  } as const;
}
