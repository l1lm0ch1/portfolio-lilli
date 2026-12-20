import AttributesPanel from '../components/character/AttributesPanel';
import CharacterIdentity from '../components/character/CharacterIdentity';
import InventoryPanel from '../components/character/InventoryPanel';
import CharacterStage from '../components/character/CharacterStage';
import XpBar from '../components/character/XpBar';

export default function Inventory() {
    return (
        <div className="mx-auto max-w-[592px] px-4 py-5 xl:max-w-[1440px] xl:px-6">
            <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[340px_minmax(0,1fr)_500px] min-[1400px]:grid-cols-[380px_minmax(0,1fr)_500px] xl:gap-5">
                <CharacterIdentity className="xl:hidden" />
                <div className="xl:col-start-2 xl:row-start-1 xl:flex">
                    <CharacterStage />
                </div>
                <div className="xl:col-start-1 xl:row-start-1">
                    <AttributesPanel />
                </div>
                <div className="xl:col-start-3 xl:row-start-1">
                    <InventoryPanel />
                </div>
                <XpBar />
            </div>
        </div>
    );
}
