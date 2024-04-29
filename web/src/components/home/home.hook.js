import {useRef, useState} from "react";
import {Rect} from "react-konva";
import Konva from "konva";

const useHomeHook = () => {
    const X1 = 0;
    const Y1 = 1;
    const X2 = 2;
    const Y2 = 3;
    const minTiles = 15;
    const cellSize = 50;
    const visualizationLineDashSpace = 6;
    const visualizationLineDashSize = cellSize - visualizationLineDashSpace;
    const lineBorderDistance = 10;
    const lineStrokeWidth = 3;

    const [gridWidth, setGridWidth] = useState(minTiles);
    const [gridHeight, setGridHeight] = useState(minTiles);
    const [newTilesQuantity, setNewTilesQuantity] = useState(0);
    const [minGridWidth, setMinGridWidth] = useState(gridWidth);
    const [minGridHeight, setMinGridHeight] = useState(gridHeight);
    const stageContainerRef = useRef(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [stageWidth, setStageWidth] = useState(window.innerWidth);
    const [stageHeight, setStageHeight] = useState(window.innerHeight);
    const [itemsMenuModel, setItemsMenuModel] = useState([]);
    const [items, setItems] = useState([]);
    const images = {
        1: require("../../resources/img/items/estante1-top.png"),
        2: require("../../resources/img/items/estante1-middle.png"),
        3: require("../../resources/img/items/estante1-bottom.png"),
    };
    const linesPosition = {
        right: {
            x1: cellSize * gridWidth + lineBorderDistance * 2 + lineStrokeWidth,
            y1: lineBorderDistance + lineStrokeWidth + visualizationLineDashSpace / 2,
            x2: cellSize * gridWidth + lineBorderDistance * 2 + lineStrokeWidth,
            y2: cellSize * gridHeight + lineBorderDistance + lineStrokeWidth
        },
        bottom: {
            x1: lineBorderDistance + lineStrokeWidth + visualizationLineDashSpace / 2,
            y1: cellSize * gridHeight + lineBorderDistance * 2 + lineStrokeWidth,
            x2: cellSize * gridWidth + lineBorderDistance + lineStrokeWidth,
            y2: cellSize * gridHeight + lineBorderDistance * 2 + lineStrokeWidth
        }
    };

    const moveSelectedItem = (e) => {
        if (!selectedItem)
            return;

        const selectedImage = getSelectedImage(e);
        if (selectedImage) {
            selectedImage.x(e.target.x());
            selectedImage.y(e.target.y());
        }
    }

    const hideSelectedItem = (e) => {
        const selectedImage = getSelectedImage(e);
        if (selectedImage) {
            selectedImage.x(-50);
            selectedImage.y(-50);
        }
    }

    function getLayer(e) {
        const stage = e.target.getStage();
        return stage.getLayers()[0];
    }

    function getSelectedImage(e) {
        const layer = getLayer(e);
        const selectedImageGroup = layer.getChildren()[2];
        return selectedImageGroup.getChildren()[0];
    }

    const addItemToCanva = (e) => {
        if (e.evt.button === 2) {
            const layer = getLayer(e);
            const imageGroup = layer.getChildren()[1];
            const existingImage = imageGroup.getChildren().find((img) => img.x() === e.target.x() && img.y() === e.target.y());
            removeExistingImage(existingImage, e);
            return;
        }

        const selectedImage = getSelectedImage(e);
        if (!selectedItem || !selectedImage) {
            return;
        }

        const newImage = selectedImage.clone({opacity: 1});
        newImage.on('mouseover', moveSelectedItem);
        newImage.on('mousedown', (e) => removeExistingImage(e.target, e));

        const layer = getLayer(e);
        const imageGroup = layer.getChildren()[1];
        const existingImage = imageGroup.getChildren().find((img) => img.x() === newImage.x() && img.y() === newImage.y());
        if (existingImage) {
            existingImage.destroy();
        }
        imageGroup.add(newImage);

        const xPosition = Math.floor(newImage.x() / cellSize) + 1;
        if (xPosition > minGridWidth) {
            setMinGridWidth(Math.max(minTiles, xPosition));
        }

        const yPosition = Math.floor(newImage.y() / cellSize) + 1;
        if (yPosition > minGridHeight) {
            setMinGridHeight(Math.max(minTiles, yPosition));
        }
    }

    const removeExistingImage = (image, e) => {
        if (e.evt.button !== 2 || !image) {
            return;
        }

        const layer = getLayer(e);
        const imageGroup = layer.getChildren()[1];

        image.destroy();

        let minXPosition = 0;
        let minYPosition = 0;
        imageGroup.getChildren()
            .forEach((img) => {
                const xPosition = Math.floor(img.x() / cellSize) + 1;
                if (xPosition > minXPosition) {
                    minXPosition = xPosition;
                }

                const yPosition = Math.floor(img.y() / cellSize) + 1;
                if (yPosition > minYPosition) {
                    minYPosition = yPosition;
                }
            });


        setMinGridWidth(Math.max(minTiles, minXPosition));
        setMinGridHeight(Math.max(minTiles, minYPosition));
    }

    const getGeneratedGrid = () => {
        const grid = [];
        for (let row = 0; row < gridHeight; row++) {
            for (let col = 0; col < gridWidth; col++) {
                grid.push(
                    <Rect
                        key={`${row}-${col}`}
                        x={col * cellSize + lineBorderDistance}
                        y={row * cellSize + lineBorderDistance}
                        width={cellSize}
                        height={cellSize}
                        stroke="#c3c3c3"
                        onMouseOver={moveSelectedItem}
                        onContextMenu={(e) => e.evt.preventDefault()}/>
                );
            }
        }
        return grid;
    };

    const itemMenuTemplate = (group) => {
        return (
            <div style={{height: cellSize * group.objects.length + "px"}}>
                {group.objects.map((object) => {
                    return (
                        <div key={object.idItem}
                             className={"flex cursor-pointer" + (object.idItem === selectedItem?.idItem ? " bg-gray-200" : "")}
                             style={{height: cellSize + "px"}}
                             onMouseEnter={onItemMenuMouseEnter}
                             onMouseLeave={onItemMenuMouseLeave}
                             onClick={() => selectItem(object.idItem)}>
                            <img src={require("../../resources/img/items/" + object.name + ".png")}
                                 className="pointer-events-none ml-1"
                                 alt={object.name}/>
                            <div className="flex align-items-center ml-2"
                                 style={{pointerEvents: "none"}}>
                                {object.label}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const onItemMenuMouseEnter = (e) => {
        e.target.style.backgroundColor = "#f0f0f0";
    };

    const onItemMenuMouseLeave = (e) => {
        e.target.style.backgroundColor = "white";
    };

    const selectItem = (idItem) => {
        const img = new window.Image();
        img.src = images[idItem];

        const newItem = {
            idItem,
            x: -50,
            y: -50,
            confirmed: false,
            image: img,
        };

        setSelectedItem(newItem);
    };

    const setupStageSize = () => {
        let height = +stageContainerRef?.current?.clientHeight;
        height = Math.max(cellSize * gridHeight, height);
        setStageHeight(height);

        let width = +stageContainerRef?.current?.clientWidth;
        width = Math.max(cellSize * gridWidth, width);
        setStageWidth(width);
    };

    const fetchObjects = () => {
        // TODO: mover pro backend, já que virá do banco de dados
        setItemsMenuModel([
            {
                objects: [
                    {
                        idItem: 1,
                        name: "estante1-top",
                        label: "Estante 1 (Topo)",
                    },
                    {
                        idItem: 2,
                        name: "estante1-middle",
                        label: "Estante 1 (Meio)",
                    },
                    {
                        idItem: 3,
                        name: "estante1-bottom",
                        label: "Estante 1 (Baixo)",
                    },
                ],
                template: (group) => {
                    return itemMenuTemplate(group);
                },
            },
        ]);
    };

    const unselectItem = () => {
        setSelectedItem(null);
    };

    const highlightDragBorder = (e, cursor) => {
        e.target.getStage().container().style.cursor = cursor;
        e.target.strokeWidth(lineStrokeWidth + 2);
    };

    const normalizeDragBorder = (e) => {
        e.target.getStage().container().style.cursor = 'default';
        e.target.strokeWidth(lineStrokeWidth);
    }

    const boundLineDraggingToAxis = (pos, isRightLine) => {
        const minGridSize = getMinGridSize(!isRightLine);

        return {
            x: isRightLine ? Math.max(minGridSize, pos.x) : lineBorderDistance,
            y: isRightLine ? lineBorderDistance : Math.max(minGridSize, pos.y)
        };
    };

    const startVisualizationLine = (e, isRightLine) => {
        const target = e.target;
        const layer = getLayer(e);
        const group = layer.getChildren()[3];
        const x = +(isRightLine ? target.x() : (target.points()[X2] / 2 + lineBorderDistance));
        const y = +(isRightLine ? (target.points()[Y2] / 2 + lineBorderDistance) : target.y());
        group.add(new Konva.Line({
            name: 'dotted-line',
            x: x,
            y: y,
            points: [0, 0, 0, 0],
            stroke: 'black',
            strokeWidth: 1,
            dash: [5, 5],
        }));

        group.add(new Konva.Text({
            name: 'text',
            text: newTilesQuantity,
            x: isRightLine ? x : (x + cellSize / 4),
            y: isRightLine ? (y - cellSize / 2) : 0,
            fontSize: 20,
            fill: 'black',
        }));
    }

    const drawVisualizationLine = (e, isRightLine) => {
        const target = e.target;
        const line = getVisualizationLine(e);
        if (!line) {
            return;
        }

        const totalGridSize = getTotalGridSize(!isRightLine);
        const minPosition = Math.floor(totalGridSize / cellSize);
        const position = isRightLine ? (target.x() - totalGridSize) : (target.y() - totalGridSize);
        const quantity = Math.floor(position / cellSize);
        setNewTilesQuantity(quantity);

        updateVisualizationLine(line, isRightLine, totalGridSize, target);
        updateVisualizationText(e, quantity, isRightLine, totalGridSize, target);
    }

    function updateVisualizationLine(line, isRightLine, totalGridSize, target) {
        const points = line.points();
        if (isRightLine) {
            points[X2] = target.x() - totalGridSize;
        } else {
            points[Y2] = target.y() - totalGridSize;
        }
    }

    function updateVisualizationText(e, quantity, isRightLine, totalGridSize, target) {
        const visualizationText = getVisualizationText(e);
        if (!visualizationText) {
            return;
        }

        visualizationText.setText(quantity);
        visualizationText.x(isRightLine ? (totalGridSize / 2 + target.x() / 2) : visualizationText.x());
        visualizationText.y(isRightLine ? visualizationText.y() : (totalGridSize / 2 + target.y() / 2));
    }

    const resizeGrid = (e, isRightLine) => {
        const line = getVisualizationLine(e);
        if (line) {
            line.destroy();
        }

        const visualizationText = getVisualizationText(e)
        if (visualizationText) {
            visualizationText.destroy();
        }

        if (isRightLine) {
            const newGridWidth = gridWidth + newTilesQuantity;
            setGridWidth(newGridWidth);

            e.target.x(newGridWidth * cellSize + lineBorderDistance * 2 + lineStrokeWidth);
            e.target.y(lineBorderDistance);
        } else {
            const newGridHeight = gridHeight + newTilesQuantity;
            setGridHeight(newGridHeight);

            e.target.x(lineBorderDistance);
            e.target.y(newGridHeight * cellSize + lineBorderDistance * 2 + lineStrokeWidth);
        }


        setNewTilesQuantity(0);
    };

    function getTotalGridSize(isRightLine) {
        return (isRightLine ? gridHeight : gridWidth) * cellSize + lineBorderDistance * 2;
    }

    function getMinGridSize(isRightSize) {
        return (isRightSize ? minGridHeight : minGridWidth) * cellSize + lineBorderDistance * 2;
    }

    function getVisualizationLine(e) {
        return getItemFromVisualizationGroupByName(e, 'dotted-line');
    }

    function getVisualizationText(e) {
        return getItemFromVisualizationGroupByName(e, 'text');
    }

    function getItemFromVisualizationGroupByName(e, name) {
        const layer = getLayer(e);
        const group = layer.getChildren()[3];
        return group.getChildren().find((child) => name === child.getAttrs().name);
    }

    return {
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
    };
};

export default useHomeHook;
