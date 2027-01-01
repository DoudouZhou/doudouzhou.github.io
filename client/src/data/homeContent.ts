import {
  findPublicationByTitle,
  getPublicationShortVenue,
  getPublicationYearLabel,
  homepagePublicationTitles,
  type Publication,
  type PublicationLink,
} from "@/data/publications";

export type SelectedPublication = {
  venue: string;
  year: string;
  title: string;
  authors: string;
  journal: string;
  links: PublicationLink[];
};

export type NewsItem = {
  date: string;
  content: string;
  link?: { label: string; href: string };
};

function cleanVenue(pub: Publication) {
  return pub.venue
    .replace(/,\s*(19|20)\d{2}\+?$/, "")
    .replace(/\s+\((ICML|ICLR|COLT)\)$/, "");
}

export const selectedPublications: SelectedPublication[] = homepagePublicationTitles.flatMap(
  (title) => {
    const pub = findPublicationByTitle(title);
    if (!pub) return [];

    return {
      venue: getPublicationShortVenue(pub),
      year: pub.type === "in-press" ? "In press" : getPublicationYearLabel(pub),
      title: pub.title,
      authors: pub.authors,
      journal: cleanVenue(pub),
      links: pub.links,
    };
  }
);

export const newsItems: NewsItem[] = [
  {
    date: "Jan 2027",
    content: "New preprint on arXiv: \"Dimension Reduction When the Type of Signal Is Unknown.\" It introduces PLACE, a foundation model for dimension reduction, which you can run on your own data in the browser.",
    link: { label: "Demo", href: "https://doudouzhou.github.io/place/" },
  },
  {
    date: "Dec 2026",
    content: "New preprint on arXiv: \"A Foundation Model for Two-Sample Testing.\" It introduces TWINS, a pretrained model that tests whether two samples have the same distribution and shows how they differ.",
    link: { label: "arXiv", href: "https://arxiv.org/abs/2612.50175" },
  },
  {
    date: "Dec 2026",
    content: "Our paper \"MATES: Multi-view Aggregated Two-Sample Test\" is now online in the Journal of the American Statistical Association.",
    link: { label: "JASA", href: "https://www.tandfonline.com/doi/full/10.1080/01621459.2026.2776109" },
  },
  {
    date: "Dec 2026",
    content: "Our paper \"Bad Genius: Counterfactual-Guided Harness Evolution Beyond Task-Specific Shortcuts\" was accepted at ICLR 2027.",
    link: { label: "arXiv", href: "https://arxiv.org/abs/2609.18366" },
  },
  {
    date: "Dec 2026",
    content: "Our paper \"Structured Transfer Learning for Survival Risk Stratification in Data-Sparse Clinical Cohorts\" is now online in the Journal of Clinical Epidemiology.",
    link: { label: "Publications", href: "/publications" },
  },
  {
    date: "Nov 2026",
    content: "New preprint on arXiv: \"Optimal Labelling Designs for Sequential Decisions on Language Model Updates.\"",
  },
  {
    date: "Nov 2026",
    content: "New preprints on arXiv: \"Prediction with Foundation Models under Deployment Budgets\" and \"Learning to Act with World Models by Valuing What Comes Next.\"",
  },
  {
    date: "Nov 2026",
    content: "New preprint on arXiv: \"Graph-Based Testing of Conditional Mean Independence with Applications to Large Language Model Evaluation.\"",
  },
  {
    date: "Oct 2026",
    content: "I am recruiting one funded NUS GRTII-affiliated PhD student in Statistics, Machine Learning, and AI for August 2027 (latest January 2028). The scholarship includes a two-year service obligation in Huangpu, Guangzhou. Application deadline: 15 November 2026.",
    link: { label: "Details and application information", href: "/join" },
  },
  {
    date: "Oct 2026",
    content: "New preprints on arXiv: \"Simultaneous Inference for Centre-Outward Rankings of Random Objects\" and \"AgentCue: Statistical Summaries for Guiding Decentralized Multi-Agent Self-Organization.\"",
  },
  {
    date: "Sep 2026",
    content: "Our paper \"Conditional Evaluation of Language Models with Cheap Auxiliary Signals\" was accepted at NeurIPS 2026.",
  },
  {
    date: "Sep 2026",
    content: "New preprint on arXiv: \"Shapley Value Estimation for Multi-Site Data with Blockwise-Missing Features.\"",
  },
  {
    date: "Sep 2026",
    content: "New preprint on arXiv: \"Human-Anchored Inference for Ranking New Models with Large Language Model Judges.\"",
  },
  {
    date: "Sep 2026",
    content: "New preprint on arXiv: \"Bad Genius: Counterfactual-Guided Harness Evolution Beyond Task-Specific Shortcuts.\"",
  },
  {
    date: "Sep 2026",
    content: "Our paper \"Bending the Learning Curve for EHR Research via Knowledge-Driven Online Multimodal Automated Phenotyping System\" is now online in the Journal of the American Statistical Association.",
  },
  {
    date: "Sep 2026",
    content: "Our paper \"Domain Adaptation Targeting Heterogeneous and Imbalanced Subgroups\" is now online in the Journal of Machine Learning Research.",
  },
  {
    date: "Aug 2026",
    content: "New preprints on arXiv: \"Conditional Evaluation of Language Models with Cheap Auxiliary Signals\" and \"Inferential Evaluation of Surrogate-Derived Models under Covariate Shift.\"",
  },
  {
    date: "Aug 2026",
    content: "New preprint on arXiv: \"Personalizing Large Language Model Agents with Small Policy Models.\"",
  },
  {
    date: "Jul 2026",
    content: "Dian Jin and Zhaohui Xu joined the group as Research Fellows.",
  },
  {
    date: "Jul 2026",
    content: "Our paper \"Contrastive Learning on Multimodal Analysis of Electronic Health Records\" was accepted by the Journal of the American Statistical Association.",
  },
  {
    date: "Jul 2026",
    content: "New preprint on arXiv: \"Pattern-Calibrated Multimodal Prediction under Blockwise Missingness.\"",
  },
  {
    date: "Jun 2026",
    content: "The R package \"ringSeg\" for RING-based change-point detection is now available on CRAN.",
  },
  {
    date: "May 2026",
    content: "Our paper \"A Judge-Aware Ranking Framework for Evaluating Large Language Models without Ground Truth\" appears at ICML 2026.",
  },
  {
    date: "Apr 2026",
    content: "Our paper \"Representation learning to advance multi-institutional studies with electronic health record data from US and France\" was accepted by Nature Communications.",
  },
  {
    date: "Apr 2026",
    content: "New preprints on arXiv: \"Cost-optimal Sequential Testing via Doubly Robust Q-learning\" and \"Hierarchical Contrastive Learning for Multimodal Data.\"",
  },
  {
    date: "Mar 2026",
    content: "Our paper \"RELEAP: Reinforcement-Enhanced Label-Efficient Active Phenotyping for Electronic Health Records\" was accepted at JAMIA Open 2026.",
  },
  {
    date: "Mar 2026",
    content: "Our paper \"From Hawkes Processes to Attention: Time-Modulated Mechanisms for Event Sequences\" was accepted at AISTATS 2026.",
  },
  {
    date: "Feb 2026",
    content: "Our paper on single index bandits was accepted at ICLR 2026.",
  },
];
