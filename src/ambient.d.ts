enum ElementTypes {
	PRIMITIVE = 'primitive',
	CAMERA = 'camera',
	LIGHT = 'light'
}

type ThreeedLayer = {
	id: string;
	name: string;
	type: string;
	visible: boolean;
	position: ThreeedPosition;
	children: ThreeedElement[];
};

type ThreeedElement = {
	id: string;
	name: string;
	type: ElementTypes;
	visible: boolean;
	position: ThreeedPosition;
	children: ThreeedElement[];
};

type ThreeedSphere = {
	id: string;
	name: string;
	type: string;
	visible: boolean;
	position: ThreeedPosition;
	children: ThreeedElement[];
};

type ThreeedPosition = {
	x: number;
	y: number;
	z: number;
};
