import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuantitySelector from "@/components/QuantitySelector/QuantitySelector.jsx";

describe("QuantitySelector", () => {
  it("не уменьшает счётчик ниже 1", async () => {
    const user = userEvent.setup();
    render(<QuantitySelector min={1} />);

    const input = screen.getByLabelText("Количество");
    const decrease = screen.getByLabelText("Уменьшить");

    expect(input).toHaveValue("1");
    expect(decrease).toBeDisabled();

    await user.click(decrease);
    expect(input).toHaveValue("1");
  });

  it("увеличивает счётчик по кнопке «+»", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<QuantitySelector min={1} onChange={onChange} />);

    await user.click(screen.getByLabelText("Увеличить"));

    expect(screen.getByLabelText("Количество")).toHaveValue("2");
    expect(onChange).toHaveBeenCalledWith(2);
  });
});
