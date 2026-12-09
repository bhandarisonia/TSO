import aiToolsImg from '../assets/courses/ai-tools.webp';
import softwareDevImg from '../assets/courses/software-dev.webp';
import basicComputerImg from '../assets/courses/basic-computer.webp';
import digitalMarketingImg from '../assets/courses/digital-marketing.webp';
import graphicVideoImg from '../assets/courses/graphic-video.webp';
import languageTrainingImg from '../assets/courses/language-training.webp';
import englishLangImg from '../assets/courses/english-language.webp';
import frenchLangImg from '../assets/courses/french-language.webp';
import germanLangImg from '../assets/courses/german-language.webp';

export const courseImagesBySlug = {
  'ai-tools': aiToolsImg,
  'software-development': softwareDevImg,
  'basic-computer': basicComputerImg,
  'digital-marketing': digitalMarketingImg,
  'graphic-video-design': graphicVideoImg,
  'english-language': englishLangImg,
  'french-language': frenchLangImg,
  'german-language': germanLangImg,
  language: languageTrainingImg,
};

export function getCourseImage(slug) {
  return courseImagesBySlug[slug] || aiToolsImg;
}
