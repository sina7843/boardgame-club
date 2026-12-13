import type { ComponentType } from 'react';
import LineThreeRenderer from '@bg/game-line-three/renderer';
import SealedBidsRenderer from '@bg/game-sealed-bids/renderer';
import UnoRenderer from '@bg/game-uno/renderer';
import ChessRenderer from '@bg/game-chess/renderer';
import SnakesRenderer from '@bg/game-snakes-ladders/renderer';
import LudoRenderer from '@bg/game-ludo/renderer';
import AmlakRenderer from '@bg/game-amlak/renderer';
import UnmatchedRenderer from '@bg/game-unmatched/renderer';
import CatanRenderer from '@bg/game-catan/renderer';
import RiskRenderer from '@bg/game-risk/renderer';
import TtrRenderer from '@bg/game-ticket-to-ride/renderer';
import BackgammonRenderer from '@bg/game-backgammon/renderer';
import CheckersRenderer from '@bg/game-checkers/renderer';
import OthelloRenderer from '@bg/game-othello/renderer';
import QuoridorRenderer from '@bg/game-quoridor/renderer';
import OnitamaRenderer from '@bg/game-onitama/renderer';
import GoRenderer from '@bg/game-go/renderer';
import SantoriniRenderer from '@bg/game-santorini/renderer';
import TakRenderer from '@bg/game-tak/renderer';
import AbaloneRenderer from '@bg/game-abalone/renderer';
import HiveRenderer from '@bg/game-hive/renderer';
import NoThanksRenderer from '@bg/game-no-thanks/renderer';
import SixNimmtRenderer from '@bg/game-six-nimmt/renderer';
import LoveLetterRenderer from '@bg/game-love-letter/renderer';
import SkullRenderer from '@bg/game-skull/renderer';
import CoupRenderer from '@bg/game-coup/renderer';
import ForSaleRenderer from '@bg/game-for-sale/renderer';
import HighSocietyRenderer from '@bg/game-high-society/renderer';
import SushiGoRenderer from '@bg/game-sushi-go/renderer';
import LostCitiesRenderer from '@bg/game-lost-cities/renderer';
import TheMindRenderer from '@bg/game-the-mind/renderer';
import SplendorRenderer from '@bg/game-splendor/renderer';
import AzulRenderer from '@bg/game-azul/renderer';
import JaipurRenderer from '@bg/game-jaipur/renderer';
import PatchworkRenderer from '@bg/game-patchwork/renderer';
import KingdominoRenderer from '@bg/game-kingdomino/renderer';
import PointSaladRenderer from '@bg/game-point-salad/renderer';
import CockroachPokerRenderer from '@bg/game-cockroach-poker/renderer';
import ScoutRenderer from '@bg/game-scout/renderer';
import CenturyRenderer from '@bg/game-century/renderer';
import SeaSaltPaperRenderer from '@bg/game-sea-salt-paper/renderer';
import HanabiRenderer from '@bg/game-hanabi/renderer';
import CamelUpRenderer from '@bg/game-camel-up/renderer';
import MachiKoroRenderer from '@bg/game-machi-koro/renderer';
import KingOfTokyoRenderer from '@bg/game-king-of-tokyo/renderer';
import CitadelsRenderer from '@bg/game-citadels/renderer';
import CarcassonneRenderer from '@bg/game-carcassonne/renderer';
import BohnanzaRenderer from '@bg/game-bohnanza/renderer';
import WondersDuelRenderer from '@bg/game-wonders-duel/renderer';
import DominionRenderer from '@bg/game-dominion/renderer';
import StarRealmsRenderer from '@bg/game-star-realms/renderer';
import TheCrewRenderer from '@bg/game-the-crew/renderer';
import CrewDeepSeaRenderer from '@bg/game-crew-deep-sea/renderer';
import SpaceBaseRenderer from '@bg/game-space-base/renderer';
import DiceThroneRenderer from '@bg/game-dice-throne/renderer';
import ElDoradoRenderer from '@bg/game-el-dorado/renderer';
import ResArcanaRenderer from '@bg/game-res-arcana/renderer';
import RaceGalaxyRenderer from '@bg/game-race-galaxy/renderer';
import BattleshipRenderer from '@bg/game-battleship/renderer';
import ArkNovaRenderer, { arkSeatCard } from '@bg/game-ark-nova/renderer';
import BrassRenderer, { brassSeatCard } from '@bg/game-brass/renderer';
import GaiaProjectRenderer, { gaiaSeatCard } from '@bg/game-gaia-project/renderer';
import TerraformingMarsRenderer, { tmSeatCard } from '@bg/game-terraforming-mars/renderer';
import BloodRageRenderer, { bloodRageSeatCard } from '@bg/game-blood-rage/renderer';
import HeatRenderer from '@bg/game-heat/renderer';
import CryptidRenderer from '@bg/game-cryptid/renderer';
import SetRenderer from '@bg/game-set/renderer';
import YahtzeeRenderer from '@bg/game-yahtzee/renderer';
import type { GameRendererProps } from '@bg/ui';
import type { PlayerCardProps } from '@bg/ui/bgv';
import type { PublicSummaryView } from '@bg/contracts';

/**
 * Reviewed UI bundles keyed by the clientBundleRef pinned on each table. A table only renders with the bundle it
 * was started with; when a new rules version ships with a new bundle, add it here and keep the old key until no
 * active table uses it (docs/ADDING_A_GAME.md).
 */
export const RENDERERS: Record<string, ComponentType<GameRendererProps<never>>> = {
  'line-three@1.0.0': LineThreeRenderer as ComponentType<GameRendererProps<never>>,
  'sealed-bids@1.0.0': SealedBidsRenderer as ComponentType<GameRendererProps<never>>,
  'uno@1.0.0': UnoRenderer as ComponentType<GameRendererProps<never>>,
  'unmatched@1.0.0': UnmatchedRenderer as ComponentType<GameRendererProps<never>>,
  'catan@1.0.0': CatanRenderer as ComponentType<GameRendererProps<never>>,
  'risk@1.0.0': RiskRenderer as ComponentType<GameRendererProps<never>>,
  'ticket-to-ride@1.0.0': TtrRenderer as ComponentType<GameRendererProps<never>>,
  'chess@1.0.0': ChessRenderer as ComponentType<GameRendererProps<never>>,
  'snakes-ladders@1.0.0': SnakesRenderer as ComponentType<GameRendererProps<never>>,
  'ludo@1.0.0': LudoRenderer as ComponentType<GameRendererProps<never>>,
  'amlak@1.0.0': AmlakRenderer as ComponentType<GameRendererProps<never>>,
  'backgammon@1.0.0': BackgammonRenderer as ComponentType<GameRendererProps<never>>,
  'checkers@1.0.0': CheckersRenderer as ComponentType<GameRendererProps<never>>,
  'othello@1.0.0': OthelloRenderer as ComponentType<GameRendererProps<never>>,
  'quoridor@1.0.0': QuoridorRenderer as ComponentType<GameRendererProps<never>>,
  'onitama@1.0.0': OnitamaRenderer as ComponentType<GameRendererProps<never>>,
  'go@1.0.0': GoRenderer as ComponentType<GameRendererProps<never>>,
  'santorini@1.0.0': SantoriniRenderer as ComponentType<GameRendererProps<never>>,
  'tak@1.0.0': TakRenderer as ComponentType<GameRendererProps<never>>,
  'abalone@1.0.0': AbaloneRenderer as ComponentType<GameRendererProps<never>>,
  'hive@1.0.0': HiveRenderer as ComponentType<GameRendererProps<never>>,
  'no-thanks@1.0.0': NoThanksRenderer as ComponentType<GameRendererProps<never>>,
  'six-nimmt@1.0.0': SixNimmtRenderer as ComponentType<GameRendererProps<never>>,
  'love-letter@1.0.0': LoveLetterRenderer as ComponentType<GameRendererProps<never>>,
  'skull@1.0.0': SkullRenderer as ComponentType<GameRendererProps<never>>,
  'coup@1.0.0': CoupRenderer as ComponentType<GameRendererProps<never>>,
  'for-sale@1.0.0': ForSaleRenderer as ComponentType<GameRendererProps<never>>,
  'high-society@1.0.0': HighSocietyRenderer as ComponentType<GameRendererProps<never>>,
  'sushi-go@1.0.0': SushiGoRenderer as ComponentType<GameRendererProps<never>>,
  'lost-cities@1.0.0': LostCitiesRenderer as ComponentType<GameRendererProps<never>>,
  'the-mind@1.0.0': TheMindRenderer as ComponentType<GameRendererProps<never>>,
  'splendor@1.0.0': SplendorRenderer as ComponentType<GameRendererProps<never>>,
  'azul@1.0.0': AzulRenderer as ComponentType<GameRendererProps<never>>,
  'jaipur@1.0.0': JaipurRenderer as ComponentType<GameRendererProps<never>>,
  'patchwork@1.0.0': PatchworkRenderer as ComponentType<GameRendererProps<never>>,
  'kingdomino@1.0.0': KingdominoRenderer as ComponentType<GameRendererProps<never>>,
  'point-salad@1.0.0': PointSaladRenderer as ComponentType<GameRendererProps<never>>,
  'cockroach-poker@1.0.0': CockroachPokerRenderer as ComponentType<GameRendererProps<never>>,
  'scout@1.0.0': ScoutRenderer as ComponentType<GameRendererProps<never>>,
  'century@1.0.0': CenturyRenderer as ComponentType<GameRendererProps<never>>,
  'sea-salt-paper@1.0.0': SeaSaltPaperRenderer as ComponentType<GameRendererProps<never>>,
  'hanabi@1.0.0': HanabiRenderer as ComponentType<GameRendererProps<never>>,
  'camel-up@1.0.0': CamelUpRenderer as ComponentType<GameRendererProps<never>>,
  'machi-koro@1.0.0': MachiKoroRenderer as ComponentType<GameRendererProps<never>>,
  'king-of-tokyo@1.0.0': KingOfTokyoRenderer as ComponentType<GameRendererProps<never>>,
  'citadels@1.0.0': CitadelsRenderer as ComponentType<GameRendererProps<never>>,
  'carcassonne@1.0.0': CarcassonneRenderer as ComponentType<GameRendererProps<never>>,
  'bohnanza@1.0.0': BohnanzaRenderer as ComponentType<GameRendererProps<never>>,
  'wonders-duel@1.0.0': WondersDuelRenderer as ComponentType<GameRendererProps<never>>,
  'dominion@1.0.0': DominionRenderer as ComponentType<GameRendererProps<never>>,
  'star-realms@1.0.0': StarRealmsRenderer as ComponentType<GameRendererProps<never>>,
  'the-crew@1.0.0': TheCrewRenderer as ComponentType<GameRendererProps<never>>,
  'crew-deep-sea@1.0.0': CrewDeepSeaRenderer as ComponentType<GameRendererProps<never>>,
  'space-base@1.0.0': SpaceBaseRenderer as ComponentType<GameRendererProps<never>>,
  'dice-throne@1.0.0': DiceThroneRenderer as ComponentType<GameRendererProps<never>>,
  'el-dorado@1.0.0': ElDoradoRenderer as ComponentType<GameRendererProps<never>>,
  'res-arcana@1.0.0': ResArcanaRenderer as ComponentType<GameRendererProps<never>>,
  'race-galaxy@1.0.0': RaceGalaxyRenderer as ComponentType<GameRendererProps<never>>,
  'battleship@1.0.0': BattleshipRenderer as ComponentType<GameRendererProps<never>>,
  'ark-nova@1.0.0': ArkNovaRenderer as ComponentType<GameRendererProps<never>>,
  'brass@1.0.0': BrassRenderer as ComponentType<GameRendererProps<never>>,
  'gaia-project@1.0.0': GaiaProjectRenderer as ComponentType<GameRendererProps<never>>,
  'terraforming-mars@1.0.0': TerraformingMarsRenderer as ComponentType<GameRendererProps<never>>,
  'blood-rage@1.0.0': BloodRageRenderer as ComponentType<GameRendererProps<never>>,
  'heat@1.0.0': HeatRenderer as ComponentType<GameRendererProps<never>>,
  'cryptid@1.0.0': CryptidRenderer as ComponentType<GameRendererProps<never>>,
  'set@1.0.0': SetRenderer as ComponentType<GameRendererProps<never>>,
  'yahtzee@1.0.0': YahtzeeRenderer as ComponentType<GameRendererProps<never>>
};

/**
 * Optional per-game rail panel: turns one seat of the public summary into PlayerCard props (the shell keeps the head,
 * clock and states). Same keys as RENDERERS.
 */
/** Renderers with their own «تأیید» step: their moves skip the shell's undo window (undo happens before confirm). */
export const CONFIRMS_IN_RENDERER = new Set(['gaia-project@1.0.0', 'terraforming-mars@1.0.0', 'brass@1.0.0', 'ark-nova@1.0.0', 'blood-rage@1.0.0']);
/**
 * Games laid out with the BGA structure (design/fit, CODE-CHANGES SH6 / GLOBAL-SPEC §0.8): real AND tutorial tables render
 * through GameView's BGA variant (`tbl-screen--bga tbl-screen--<game>`: one top bar, a 240 rail that is sticky only when it
 * fits, page scroll), never through FrameView. Each group stage (G1…G6) adds its games here.
 */
const HEAVY = ['gaia-project', 'terraforming-mars', 'brass', 'ark-nova', 'blood-rage'];
/** Group stages of design/fit (CODE-CHANGES §0): each stage moves its games onto the BGA shell. */
const FIT_GROUPS: Record<string, string[]> = {
  G1: ['abalone', 'backgammon', 'checkers', 'go', 'hive', 'line-three', 'onitama', 'othello', 'quoridor', 'santorini', 'tak'],
  G2: ['amlak', 'battleship', 'camel-up', 'ludo', 'risk', 'snakes-ladders', 'yahtzee'],
  G3: ['bohnanza', 'cockroach-poker', 'coup', 'crew-deep-sea', 'for-sale', 'hanabi', 'high-society', 'jaipur', 'lost-cities', 'love-letter', 'no-thanks'],
  G4: ['point-salad', 'scout', 'sea-salt-paper', 'sealed-bids', 'set', 'six-nimmt', 'skull', 'sushi-go', 'the-crew', 'the-mind', 'uno'],
  G5: ['azul', 'carcassonne', 'catan', 'century', 'citadels', 'cryptid', 'dice-throne', 'dominion', 'el-dorado', 'heat', 'king-of-tokyo'],
  G6: ['kingdomino', 'machi-koro', 'patchwork', 'race-galaxy', 'res-arcana', 'space-base', 'splendor', 'star-realms', 'ticket-to-ride', 'unmatched', 'wonders-duel'],
};
export const BGA_LAYOUT = new Set([...HEAVY, ...Object.values(FIT_GROUPS).flat()].map((g) => `${g}@1.0.0`));
/** Games that draw their own table frame (design/games/chess): the shell passes `frame` and keeps only the game bar and chat. */
export const OWN_FRAME = new Set(['chess@1.0.0']);

export const SEAT_CARDS: Record<string, (seat: PublicSummaryView['seats'][number], turn: boolean) => Partial<PlayerCardProps>> = {
  'gaia-project@1.0.0': gaiaSeatCard,
  'brass@1.0.0': (seat) => brassSeatCard(seat as Parameters<typeof brassSeatCard>[0]),
  'terraforming-mars@1.0.0': (seat, turn) => tmSeatCard(seat, turn),
  'ark-nova@1.0.0': (seat, turn) => arkSeatCard(seat as Parameters<typeof arkSeatCard>[0], turn),
  'blood-rage@1.0.0': (seat, turn) => bloodRageSeatCard(seat as Parameters<typeof bloodRageSeatCard>[0], turn)
};

/**
 * Games on the shared table frame of design/games/group-a…d (Table.tsx FrameView), keyed by game id (= folder slug).
 * 'duel' = two player bars around the board (two-player board games); 'seats' = opponent seat strip on top. A 'duel'
 * game at a table with more than two seats (Quoridor for four) falls back to 'seats'. To put a game on the frame, add
 * its id here; its renderer then keeps only the game's own area (see `useInFrame`, `RailSlot` in @bg/ui).
 */
const GROUP_A = ['abalone', 'backgammon', 'checkers', 'go', 'hive', 'line-three', 'onitama', 'othello', 'quoridor', 'santorini', 'tak'];
const GROUP_BCD = [
  'amlak', 'battleship', 'camel-up', 'ludo', 'risk', 'snakes-ladders', 'yahtzee',
  'bohnanza', 'cockroach-poker', 'coup', 'crew-deep-sea', 'for-sale', 'hanabi', 'high-society', 'jaipur', 'lost-cities', 'love-letter', 'no-thanks', 'point-salad',
  'scout', 'sea-salt-paper', 'sealed-bids', 'set', 'six-nimmt', 'skull', 'sushi-go', 'the-crew', 'the-mind', 'uno',
  'azul', 'carcassonne', 'catan', 'century', 'citadels', 'cryptid', 'dice-throne', 'dominion', 'el-dorado', 'heat', 'king-of-tokyo', 'kingdomino', 'machi-koro',
  'patchwork', 'race-galaxy', 'res-arcana', 'space-base', 'splendor', 'star-realms', 'ticket-to-ride', 'unmatched', 'wonders-duel'
];
export const GROUP_FRAME: Record<string, 'duel' | 'seats'> = {
  ...Object.fromEntries(GROUP_A.map((id) => [id, 'duel' as const])),
  ...Object.fromEntries(GROUP_BCD.map((id) => [id, 'seats' as const]))
};
