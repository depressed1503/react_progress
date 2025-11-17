import React, { useMemo } from "react"
import { OverlayTrigger, Tooltip } from "react-bootstrap"
import "./ProgressBar.css"


interface Stage {
	name: string
	count: number
	color: string // цвет фона
}

interface ProgressTrackerProps {
	stages: Stage[]
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
	stages,
}) => {
	const total = useMemo(
		() => stages.reduce((sum, stage) => sum + stage.count, 0),
		[stages]
	)
	return (
		<div className="d-flex w-100 progress-bar-container">
			{stages.map((stage, index) => (
				<OverlayTrigger
					key={index}
					placement="top"
					overlay={
						<Tooltip id={`tooltip-${index}`}>
							<strong>{stage.name}</strong> — {stage.count} элементов
						</Tooltip>
					}
				>
					<div
						style={{
							width: `${(stage.count / total) * 100}%`,
							backgroundColor: stage.color,
						}}
						className="d-flex align-items-center justify-content-center text-white progress-bar-stage"
					>
					</div>
				</OverlayTrigger>
			))}
		</div>
	)
}
