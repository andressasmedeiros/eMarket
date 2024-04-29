import Navbar from "../navbar/navbar.component";
import {useEffect} from "react";
import {Group, Image, Layer, Line, Stage} from "react-konva";
import useHomeHook from "./home.hook";
import "./home.css";
import {Menu} from "primereact/menu";

function Home(props) {
    const {
        setupStageSize,
        fetchObjects,
        stageWidth,
        stageHeight,
        gridWidth,
        gridHeight,
        cellSize,
        stageContainerRef,
        itemsMenuModel,
        getGeneratedGrid,
        items,
        selectedItem,
        addItemToCanva,
        moveSelectedItem,
        hideSelectedItem,
        unselectItem,
        linesPosition,
        lineBorderDistance,
        lineStrokeWidth,
        highlightDragBorder,
        normalizeDragBorder,
        boundLineDraggingToAxis,
        startVisualizationLine,
        drawVisualizationLine,
        resizeGrid,
        visualizationLineDashSize,
        visualizationLineDashSpace
    } = useHomeHook(props);

    useEffect(() => {
        fetchObjects();
        setupStageSize();
        document.addEventListener('keydown', () => unselectItem());
    }, [selectedItem, gridWidth, gridHeight]); // eslint-disable-line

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

                            <Group>
                                <Line name={'right'}
                                      x={gridWidth * cellSize + lineBorderDistance * 2 + lineStrokeWidth}
                                      y={lineBorderDistance}
                                      points={[
                                          0,
                                          visualizationLineDashSpace / 2,
                                          0,
                                          gridHeight * cellSize + lineStrokeWidth
                                      ]}
                                      onMouseOver={e => highlightDragBorder(e, 'col-resize')}
                                      onMouseLeave={normalizeDragBorder}
                                      stroke="black"
                                      strokeWidth={lineStrokeWidth}
                                      dash={[visualizationLineDashSize, visualizationLineDashSpace]}
                                      lineCap={'round'}
                                      draggable
                                      onDragStart={e => startVisualizationLine(e, true)}
                                      onDragMove={e => drawVisualizationLine(e, true)}
                                      onDragEnd={e => resizeGrid(e, true)}
                                      dragBoundFunc={(pos) => boundLineDraggingToAxis(pos, true)}/>

                                <Line name={'bottom'}
                                      x={lineBorderDistance}
                                      y={gridHeight * cellSize + lineBorderDistance * 2 + lineStrokeWidth}
                                      points={[
                                          visualizationLineDashSpace / 2,
                                          0,
                                          gridWidth * cellSize + lineStrokeWidth,
                                          0
                                      ]}
                                      onMouseOver={e => highlightDragBorder(e, 'row-resize')}
                                      onMouseLeave={normalizeDragBorder}
                                      stroke="black"
                                      strokeWidth={lineStrokeWidth}
                                      dash={[visualizationLineDashSize, visualizationLineDashSpace]}
                                      lineCap={'round'}
                                      draggable
                                      onDragStart={e => startVisualizationLine(e, false)}
                                      onDragMove={e => drawVisualizationLine(e, false)}
                                      onDragEnd={e => resizeGrid(e, false)}
                                      dragBoundFunc={(pos) => boundLineDraggingToAxis(pos, false)}/>
                            </Group>
                        </Layer>
                    </Stage>
                </div>
            </div>
        </div>
    );
}

export default Home;
