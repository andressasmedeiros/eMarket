import Navbar from "../navbar/navbar.component";
import {useEffect} from "react";
import {Group, Image, Layer, Stage} from "react-konva";
import useHomeHook from "./home.hook";
import "./home.css";
import {Menu} from "primereact/menu";

function Home(props) {
    const {
        setupStageSize,
        fetchObjects,
        stageWidth,
        stageHeight,
        stageContainerRef,
        itemsMenuModel,
        getGeneratedGrid,
        items,
        selectedItem,
        addItemToCanva,
        moveSelectedItem,
        hideSelectedItem,
        unselectItem
    } = useHomeHook(props);

    useEffect(() => {
        fetchObjects();
        setupStageSize();
        document.addEventListener('keydown', () => unselectItem());
    }, [selectedItem]); // eslint-disable-line

    return (
        <div>
            <Navbar/>

            <div className="grid m-0 p-0 stage-page">
                <div
                    className="xl:col-2 lg:col-3 md:col-3 col-12 m-0 p-0 border-gray-right overflow-y-scroll stage-page">
                    <Menu model={itemsMenuModel} className="w-100 m-0 p-0"/>
                </div>

                <div className="xl:col-10 lg:col-9 md:col-9 col-12 m-0 p-0 overflow-scroll stage-page"
                     ref={stageContainerRef}>
                    <Stage width={stageWidth}
                           height={stageHeight}
                           onMouseLeave={hideSelectedItem}>
                        <Layer>
                            <Group>
                                {getGeneratedGrid()}
                            </Group>

                            <Group>
                                {items.map(item => {
                                    return <Image
                                        key={item.idItem}
                                        idItem={item.idItem}
                                        x={item.x}
                                        y={item.y}
                                        image={item.image}
                                        onMouseOver={moveSelectedItem}
                                        draggable
                                    />
                                })}
                            </Group>

                            <Group>
                                {selectedItem && <Image
                                    idItem={selectedItem.idItem}
                                    x={selectedItem.x}
                                    y={selectedItem.y}
                                    opacity={0.5}
                                    onMouseDown={addItemToCanva}
                                    onContextMenu={e => e.evt.preventDefault()}
                                    image={selectedItem.image}
                                />}
                            </Group>
                        </Layer>
                    </Stage>
                </div>
            </div>
        </div>
    );
}

export default Home;
