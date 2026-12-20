import AttributesPanel from '../components/character/AttributesPanel';
import CharacterIdentity from '../components/character/CharacterIdentity';
import InventoryPanel from '../components/character/InventoryPanel';

export default function Inventory() {
    return (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-6">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[380px_minmax(0,1fr)_500px] lg:gap-5">
                <CharacterIdentity className="lg:hidden" />
                <AttributesPanel />
                <div className="lg:col-start-3">
                    <InventoryPanel />
                </div>
            </div>
        </div>
    );
}
