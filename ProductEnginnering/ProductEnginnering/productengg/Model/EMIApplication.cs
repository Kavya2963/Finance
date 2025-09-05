namespace ProductEngg.Models;

public class EMIApplication {
    public int Id { get; set; }
    public int CustomerId { get; set; }
    public bool IsApproved { get; set; }
    public int EMICardTypeId { get; set; }
    public DateTime ApprovedOn { get; set; }
}
