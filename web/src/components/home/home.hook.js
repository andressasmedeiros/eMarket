import {useRef, useState} from "react";
import {Rect} from "react-konva";

const useHomeHook = () => {
    const gridWidth = 5;
    const gridHeight = 5;
    const cellSize = 50;

    const [stageWidth, setStageWidth] = useState(window.innerWidth);
    const [stageHeight, setStageHeight] = useState(window.innerHeight);
    const [itemsMenuModel, setItemsMenuModel] = useState([]);
    const [items, setItems] = useState([]);
    const images = {
        1: require("../../resources/img/items/estante1-top.png"),
        2: require("../../resources/img/items/estante1-middle.png"),
        3: require("../../resources/img/items/estante1-bottom.png"),
    };
    const stageContainerRef = useRef(null);
    const [selectedItem, setSelectedItem] = useState(null);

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
            removeExistingImage(e);
            return;
        }

        const selectedImage = getSelectedImage(e);
        if (!selectedItem || !selectedImage)
            return;

        const newImage = selectedImage.clone({opacity: 1});
        newImage.on('mouseover', moveSelectedItem);
        newImage.on('mousedown', removeExistingImage);

        const layer = getLayer(e);
        const imageGroup = layer.getChildren()[1];
        const existingImage = imageGroup.getChildren().find((img) => img.x() === newImage.x() && img.y() === newImage.y());
        if (existingImage) {
            existingImage.destroy();
        }
        imageGroup.add(newImage);
    }

    const removeExistingImage = (e) => {
        if (e.evt.button !== 2) {
            return;
        }

        const layer = getLayer(e);
        const imageGroup = layer.getChildren()[1];
        const image = imageGroup.getChildren().find((img) => img.x() === e.target.x() && img.y() === e.target.y());
        if (image) {
            image.destroy();
        }
    }

    const getGeneratedGrid = () => {
        const grid = [];
        for (let row = 0; row < gridHeight; row++) {
            for (let col = 0; col < gridWidth; col++) {
                grid.push(
                    <Rect
                        key={`${row}-${col}`}
                        x={col * cellSize}
                        y={row * cellSize}
                        width={cellSize}
                        height={cellSize}
                        stroke="#c3c3c3"
                        onMouseOver={moveSelectedItem}
                        onMouseDown={removeExistingImage}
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

    return {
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
    };
};

export default useHomeHook;
