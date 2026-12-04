import aiToolsImg from '../assets/courses/ai-tools.jpg';
import softwareDevImg from '../assets/courses/software-dev.jpg';
import basicComputerImg from '../assets/courses/basic-computer.jpg';
import digitalMarketingImg from '../assets/courses/digital-marketing.jpg';
import graphicVideoImg from '../assets/courses/graphic-video.jpg';
import languageTrainingImg from '../assets/courses/language-training.jpg';
import englishLangImg from '../assets/courses/english-language.jpg';
import frenchLangImg from '../assets/courses/french-language.jpg';
import germanLangImg from '../assets/courses/german-language.jpg';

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
