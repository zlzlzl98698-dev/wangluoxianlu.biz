import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import './styles/custom.css';
import Layout from './Layout.vue';
import NavGroupWithLink from './components/NavGroupWithLink.vue';
import HomeHero from './components/HomeHero.vue';
import HomeAtlas from './components/HomeAtlas.vue';
import RouteTypeCard from './components/RouteTypeCard.vue';
import RouteAtlas from './components/RouteAtlas.vue';
import RegionDirectory from './components/RegionDirectory.vue';
import CarrierCard from './components/CarrierCard.vue';
import NodeInventory from './components/NodeInventory.vue';
import NetworkTopology from './components/NetworkTopology.vue';
import RouteEvidence from './components/RouteEvidence.vue';
import RouteHistory from './components/RouteHistory.vue';
import RouteCompare from './components/RouteCompare.vue';
import PerformanceReport from './components/PerformanceReport.vue';
import SpeedReport from './components/SpeedReport.vue';
import AvailabilityMatrix from './components/AvailabilityMatrix.vue';
import CompatibilityMatrix from './components/CompatibilityMatrix.vue';
import BrandCard from './components/BrandCard.vue';
import BrandDetailShell from './components/BrandDetailShell.vue';
import RankingTable from './components/RankingTable.vue';
import PricingTable from './components/PricingTable.vue';
import SearchPanel from './components/SearchPanel.vue';
import SourceNote from './components/SourceNote.vue';
import AffiliateCTA from './components/AffiliateCTA.vue';
import RelatedArticles from './components/RelatedArticles.vue';
import ToolWorkbench from './components/ToolWorkbench.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('NavGroupWithLink', NavGroupWithLink);
    app.component('HomeHero', HomeHero);
    app.component('HomeAtlas', HomeAtlas);
    app.component('RouteTypeCard', RouteTypeCard);
    app.component('RouteAtlas', RouteAtlas);
    app.component('RegionDirectory', RegionDirectory);
    app.component('CarrierCard', CarrierCard);
    app.component('NodeInventory', NodeInventory);
    app.component('NetworkTopology', NetworkTopology);
    app.component('RouteEvidence', RouteEvidence);
    app.component('RouteHistory', RouteHistory);
    app.component('RouteCompare', RouteCompare);
    app.component('PerformanceReport', PerformanceReport);
    app.component('SpeedReport', SpeedReport);
    app.component('AvailabilityMatrix', AvailabilityMatrix);
    app.component('CompatibilityMatrix', CompatibilityMatrix);
    app.component('BrandCard', BrandCard);
    app.component('BrandDetailShell', BrandDetailShell);
    app.component('RankingTable', RankingTable);
    app.component('PricingTable', PricingTable);
    app.component('SearchPanel', SearchPanel);
    app.component('SourceNote', SourceNote);
    app.component('AffiliateCTA', AffiliateCTA);
    app.component('RelatedArticles', RelatedArticles);
    app.component('ToolWorkbench', ToolWorkbench);
  }
} satisfies Theme;
